# NestJS CRUD Sample Project

Dự án học tập NestJS framework với ví dụ CRUD Users.

## Tính năng

- ✅ CRUD operations cho User entity
- ✅ DTOs cho validation
- ✅ Controllers và Services
- ✅ Module-based architecture

## Cấu trúc dự án

```
src/
├── app.controller.ts      # Root controller
├── app.module.ts          # Root module
├── app.service.ts         # Root service
├── main.ts                # Entry point
└── users/
    ├── users.controller.ts    # Users controller với CRUD endpoints
    ├── users.module.ts        # Users module
    ├── users.service.ts       # Users service với business logic
    ├── dto/
    │   ├── create-user.dto.ts # DTO cho tạo user
    │   └── update-user.dto.ts # DTO cho cập nhật user
    └── interfaces/
        └── user.interface.ts  # User interface
```

## Cài đặt

```bash
# Cài đặt dependencies
npm install
```

## Chạy ứng dụng

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## API Endpoints

### Users

- **GET** `/users` - Lấy danh sách tất cả users
- **GET** `/users/:id` - Lấy thông tin user theo ID
- **POST** `/users` - Tạo user mới
- **PUT** `/users/:id` - Cập nhật user
- **DELETE** `/users/:id` - Xóa user

### Ví dụ request

#### Tạo user mới
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "age": 25}'
```

#### Lấy tất cả users
```bash
curl http://localhost:3000/users
```

#### Lấy user theo ID
```bash
curl http://localhost:3000/users/1
```

#### Cập nhật user
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "John Smith", "age": 26}'
```

#### Xóa user
```bash
curl -X DELETE http://localhost:3000/users/1
```

## Các lệnh khác

```bash
# Chạy tests
npm run test

# Build
npm run build

# Lint
npm run lint

# Format code
npm run format
```

## Học NestJS

### Khái niệm cơ bản

1. **Modules**: Tổ chức code thành các module logic
2. **Controllers**: Xử lý HTTP requests và responses
3. **Services**: Chứa business logic
4. **DTOs**: Data Transfer Objects cho validation
5. **Dependency Injection**: DI pattern của NestJS

### Tài liệu

- [NestJS Documentation](https://docs.nestjs.com/)
- [NestJS Fundamentals](https://docs.nestjs.com/first-steps)
- [NestJS CRUD](https://docs.nestjs.com/recipes/crud-generator)

## License

MIT
