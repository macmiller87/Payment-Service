import { IBuyProductModel } from "../modules/buyProduct/model/implementation-IBuyProductModel/iBuyProductModel.ts";
import { IAdminModel } from "../modules/admin/model/implementation-IAdminModel/iAdminModel.ts";
import { IUserModel } from "../modules/user/model/implementation-IUserModel/IUserModel.ts";
import { BuyProductModel } from "../modules/buyProduct/model/buyProduct.model.ts";
import { AdminModel } from "../modules/admin/model/admin.model.ts";
import { UserModel } from "../modules/user/model/user.model.ts";
import { PrismaService } from "./prismaService.ts";
import { Module } from "@nestjs/common";

@Module({
  providers: [
    PrismaService,

    {
      provide: IAdminModel,
      useClass: AdminModel,
    },

    {
      provide: IUserModel,
      useClass: UserModel,
    },

    {
      provide: IBuyProductModel,
      useClass: BuyProductModel,
    },

  ],

  exports: [IAdminModel, IUserModel, IBuyProductModel],
})

export class PrismaModule {}