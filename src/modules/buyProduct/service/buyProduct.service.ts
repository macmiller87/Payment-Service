import { PaymentGatewayService } from "../../../utils/paymentGateway/paymentGateway.service.ts";
import { IBuyProductModel } from "../model/implementation-IBuyProductModel/iBuyProductModel.ts";
import { IAdminModel } from "../../admin/model/implementation-IAdminModel/iAdminModel.ts";
import { IUserModel } from "../../user/model/implementation-IUserModel/IUserModel.ts";
import { BuyProduc } from "../model/entity/buyProduct.entity.ts";
import { AppError } from "../../../utils/errors/appError.ts";
import { Injectable } from "@nestjs/common";

@Injectable()
export class BuyProductService {

    constructor(
        private readonly buyProductModel: IBuyProductModel,
        private readonly adminModel: IAdminModel,
        private readonly userModel: IUserModel,
        private readonly paymentGateway: PaymentGatewayService
    ) {}

    async buyProduct(product_id: string, user_id: string): Promise<BuyProduc> {

        const findProductById = await this.adminModel.findProductById(product_id);

        if(!findProductById) {
            throw new AppError("Product not found !", 404);
        }

        const findUserById = await this.userModel.findUserById(user_id);

        if(!findUserById) {
            throw new AppError("User not found !", 404);
        }

        const checkUserBalance = Number(findUserById.balance) >= findProductById.price ? true : false;

        if(checkUserBalance === true) {
            const makeBuyByPaymentGateway = await this.paymentGateway.makePaymentByGateway(findProductById.price, findUserById);

            if(makeBuyByPaymentGateway) {
                const mathOper = Number(findUserById.balance) - findProductById.price;
                const balance = mathOper;

                await this.adminModel.updateUserId(product_id, user_id);
                await this.userModel.updateUserBalance(user_id, balance);

                const buy = await this.buyProductModel.buyProduct({
                    product_id,
                    user_id,
                    gateway_id: makeBuyByPaymentGateway.id,
                    status: makeBuyByPaymentGateway.status,
                    amount: findProductById.price,
                    amountReceived: findProductById.price,
                    currency: makeBuyByPaymentGateway.currency,
                    paymentMethodTypes: String(makeBuyByPaymentGateway.payment_method_types),
                    latestCharge: String(makeBuyByPaymentGateway.latest_charge),
                    created: makeBuyByPaymentGateway.created
                });

                return buy;
            }

            throw makeBuyByPaymentGateway;
        }

        throw new AppError("User don't have enougth balance !", 401);
    }

    async findProductPurchased(payment_id: string): Promise<BuyProduc> {

        const findPaymentByID = await this.buyProductModel.findPaymentByID(payment_id);

        if(!findPaymentByID) {
            throw new AppError("Payment order not found !", 404);
        }

        return findPaymentByID;
    }

}