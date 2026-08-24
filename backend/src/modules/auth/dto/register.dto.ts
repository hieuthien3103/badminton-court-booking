import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, IsIn, Matches, Min, MinLength } from 'class-validator';

export class RegisterDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^(0(3|5|7|8|9)\d{8}|\+84(3|5|7|8|9)\d{8})$/, {
    message: 'Số điện thoại không đúng định dạng Việt Nam',
  })
  phone?: string;

  @IsOptional()
  @IsIn(['CUSTOMER', 'OWNER'])
  role?: 'CUSTOMER' | 'OWNER';

  @IsOptional()
  @IsString()
  venueName?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  district?: string;

  @IsOptional()
  @IsString()
  venueAddress?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  courtCount?: number;

  @IsOptional()
  @IsIn([50, 100])
  depositPercent?: 50 | 100;
}