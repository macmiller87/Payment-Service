import { IBuyProductModel } from "./implementation-IBuyProductModel/iBuyProductModel.ts";
import { PrismaService } from "../../../prismaORM/prismaService.ts";
import { BuyProduc, IBuyProductDTO } from "./entity/buyProduct.entity.ts";
import { Injectable } from "@nestjs/common";

@Injectable()
export class BuyProductModel implements IBuyProductModel {

    constructor(private readonly prismaService: PrismaService) {}

    async buyProduct(data: IBuyProductDTO): Promise<BuyProduc> {
        const create = await this.prismaService.product_Purchased_By_Payment_Gateway.create({
            data: {
                produc_id: data.product_id,
                user_id: data.user_id,
                gateway_id: data.gateway_id,
                status: data.status,
                amount: data.amount,
                amountReceived: data.amountReceived,
                currency: data.currency,
                paymentMethodTypes: String(data.paymentMethodTypes),
                latestCharge: data.latestCharge,
                created: data.created
            }
        });

        return new BuyProduc({
            id: create.id,
            product_id: create.produc_id,
            user_id: create.user_id,
            gateway_id: create.gateway_id,
            status: create.status,
            amount: Number(create.amount),
            amountReceived: Number(create.amountReceived),
            currency: create.currency,
            paymentMethodTypes: create.paymentMethodTypes,
            latestCharge: create.latestCharge,
            created: create.created
        });
        
    }

    async findPaymentByID(payment_id: string): Promise<BuyProduc | null> {
        const find = await this.prismaService.product_Purchased_By_Payment_Gateway.findFirst({
            where: {
                id: payment_id
            }
        });

        if(find) {

            return new BuyProduc({
                id: find.id,
                product_id: find.produc_id,
                user_id: find.user_id,
                gateway_id: find.gateway_id,
                status: find.status,
                amount: Number(find.amount),
                amountReceived: Number(find.amountReceived),
                currency: find.currency,
                paymentMethodTypes: find.paymentMethodTypes,
                latestCharge: find.latestCharge,
                created: find.created
            });

        }

        return find;
    }

}