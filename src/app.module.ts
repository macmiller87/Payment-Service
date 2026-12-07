import { BuyProductController } from './modules/buyProduct/controller/buyProduct.controller.ts';
import { PaymentGatewayService } from './utils/paymentGateway/paymentGateway.service.ts';
import { BuyProductService } from './modules/buyProduct/service/buyProduct.service.ts';
import { AdminController } from './modules/admin/controller/admin.controller.ts';
import { UserController } from './modules/user/controller/user.controller.ts';
import { AdminService } from './modules/admin/service/admin.service.ts';
import { UserService } from './modules/user/service/user.service.ts';
import { PrismaModule } from './prismaORM/prisma.module.ts';
import { jwtService } from './utils/jwt/jwt.service.ts';
import { Module } from '@nestjs/common';

@Module({
  imports: [PrismaModule],
  controllers: [AdminController, UserController, BuyProductController],
  providers: [AdminService, UserService, BuyProductService, jwtService, PaymentGatewayService],
})

export class AppModule {}
