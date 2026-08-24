import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../database/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    if (dto.role === 'OWNER' && (!dto.venueName || !dto.city || !dto.district || !dto.venueAddress)) {
      throw new ConflictException('Vui lòng nhập đầy đủ thông tin cơ sở kinh doanh');
    }

    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ phone: dto.phone }, ...(dto.email ? [{ email: dto.email }] : [])] },
    });
    if (existing) {
      throw new ConflictException('Email hoặc số điện thoại đã được sử dụng');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        fullName: dto.fullName,
        phone: dto.phone,
        role: dto.role ?? 'CUSTOMER',
      },
    });

    if (dto.role === 'OWNER' && dto.venueName && dto.city && dto.district && dto.venueAddress) {
      const badminton = await this.prisma.sport.upsert({
        where: { slug: 'badminton' },
        update: {},
        create: { name: 'Cầu lông', slug: 'badminton', icon: 'badminton', minPlayers: 2 },
      });
      const slug = `${dto.venueName}-${user.id.slice(0, 8)}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      await this.prisma.venue.create({
        data: {
          ownerId: user.id,
          name: dto.venueName,
          slug,
          address: dto.venueAddress,
          city: dto.city,
          district: dto.district,
          defaultDepositPercent: dto.depositPercent ?? 50,
          courts: dto.courtCount
            ? { create: Array.from({ length: dto.courtCount }, (_, index) => ({ name: `Sân ${index + 1}`, sportId: badminton.id, pricePerHour: 0 })) }
            : undefined,
        },
      });
    }

    return this.buildAuthResponse(user);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.identifier }, { phone: dto.identifier }] },
    });
    if (!user) {
      throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
    }

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return this.buildAuthResponse(user);
  }

  private buildAuthResponse(user: {
    id: string;
    email: string | null;
    fullName: string;
    role: string;
  }) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    };
  }
}