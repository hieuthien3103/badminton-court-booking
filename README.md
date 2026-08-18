# 🏸 Badminton Booking — Fullstack Sports Venue Marketplace

Nền tảng đặt sân cầu lông trực tuyến, kết nối **chủ sân** và **khách hàng**. Kiến trúc mở rộng được cho nhiều môn thể thao trong tương lai (bóng đá, bóng rổ, tennis, pickleball...).

## 🛠 Tech Stack

| Layer      | Công nghệ |
|------------|-----------|
| Frontend   | React + TypeScript + Vite + Tailwind CSS |
| Backend    | NestJS + TypeScript |
| Database   | PostgreSQL |
| ORM        | Prisma (hoặc TypeORM) |
| Auth       | JWT (access + refresh token) |
| Container  | Docker + Docker Compose |
| API Docs   | Swagger (`@nestjs/swagger`) |

## 📁 Cấu trúc thư mục

```
badminton-booking/
├── frontend/           # React app
├── backend/            # NestJS app
├── docker-compose.yml  # PostgreSQL + pgAdmin
├── .env.example        # Biến môi trường cho docker-compose
└── README.md
```

## 🚀 Hướng dẫn chạy local

### 1. Clone repo
```bash
git clone https://github.com/<your-username>/badminton-booking.git
cd badminton-booking
```

### 2. Khởi động Database (Docker)
```bash
cp .env.example .env
docker-compose up -d
```
- PostgreSQL: `localhost:5432`
- pgAdmin: `http://localhost:5050` (đăng nhập bằng email/password trong `.env`)

### 3. Setup Backend (NestJS)
```bash
cd backend
cp ../backend.env.example .env   # chỉnh lại giá trị nếu cần
npm install
npm run start:dev
```
Backend chạy tại: `http://localhost:3000`
Swagger docs (nếu đã cấu hình): `http://localhost:3000/api`

### 4. Setup Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
Frontend chạy tại: `http://localhost:5173`

## 📌 Roadmap tính năng

- [ ] Auth (đăng ký/đăng nhập, phân quyền Customer/Owner/Admin)
- [ ] Quản lý sân & khung giờ (Owner)
- [ ] Tìm kiếm & đặt sân (Customer)
- [ ] Thanh toán online
- [ ] Dashboard doanh thu (Owner)
- [ ] Quản trị hệ thống (Admin)
- [ ] Đánh giá & review sân

## 👤 Tác giả

Dự án cá nhân — Badminton Court Booking Platform