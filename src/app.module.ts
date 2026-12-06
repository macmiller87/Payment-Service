import { AdminController } from './modules/admin/controller/admin.controller.ts';
import { AdminService } from './modules/admin/service/admin.service.ts';
import { PrismaModule } from './prismaORM/prisma.module.ts';
import { jwtService } from './utils/jwt/jwt.service.ts';
import { Module } from '@nestjs/common';

@Module({
  imports: [PrismaModule],
  controllers: [AdminController],
  providers: [AdminService, jwtService],
})

export class AppModule {}
