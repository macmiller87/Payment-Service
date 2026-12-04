import { IAdminModel } from "../modules/admin/model/implementation-IAdminModel/iAdminModel.ts";
import { AdminModel } from "../modules/admin/model/admin.model.ts";
import { PrismaService } from "./prismaService.ts";
import { Module } from "@nestjs/common";

@Module({
  providers: [
    PrismaService,

    {
      provide: IAdminModel,
      useClass: AdminModel,
    },

  ],

  exports: [IAdminModel],
})

export class PrismaModule {}