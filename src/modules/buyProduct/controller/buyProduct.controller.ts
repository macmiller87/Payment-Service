import { Audience } from "../../../utils/authGuard/audience.decorator.ts";
import { Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { ApiCreatedResponse, ApiExtraModels } from "@nestjs/swagger";
import { BuyProductService } from "../service/buyProduct.service.ts";
import { AuthGuard } from "../../../utils/authGuard/auth.guard.ts";
import { BuyProduc } from "../model/entity/buyProduct.entity.ts";

@ApiExtraModels(BuyProduc)
@UseGuards(AuthGuard)
@Audience("USER")
@Controller("api/buyProduct")
export class BuyProductController {

    constructor(private readonly buyProductService: BuyProductService) {}

    @Post()
    @ApiCreatedResponse({
        type: BuyProduc
    })
    async create(@Query("product_id") productId: string, @Query("user_id") userId: string) {
        const { id, product_id, user_id, gateway_id, status, amount, amountReceived, currency, paymentMethodTypes, latestCharge, created } =  await this.buyProductService.buyProduct(productId, userId);

        return {
            id,
            product_id,
            user_id,
            gateway_id,
            status,
            amount,
            amountReceived,
            currency,
            paymentMethodTypes,
            latestCharge,
            created
        }
    }

    @Get("/:payment_id")
    @ApiCreatedResponse({
        type: BuyProduc
    })
    async getPayment(@Query("payment_id") payment_id: string) {
        const { id, product_id, user_id, gateway_id, status, amount, amountReceived, currency, paymentMethodTypes, latestCharge, created } =  await this.buyProductService.findProductPurchased(payment_id);

        return {
            id,
            product_id,
            user_id,
            gateway_id,
            status,
            amount,
            amountReceived,
            currency,
            paymentMethodTypes,
            latestCharge,
            created
        }

    }

}