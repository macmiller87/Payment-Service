import { Users } from "../../modules/user/model/entity/user.entity.ts";
import { BadGatewayException, Injectable } from "@nestjs/common";
import Stripe from "stripe";

@Injectable()
export class PaymentGatewayService {
    private readonly stripeGateway: Stripe;

    constructor() {
        const tokenGateway = String(process.env.TOKEN_GATEWAY);

        this.stripeGateway = new Stripe(tokenGateway, {
            host: "localhost",
            port: 4010,
            protocol: "http",
            maxNetworkRetries: 0
        });

    }

    async makePaymentByGateway(price: number, user: Users) {

        try {
         
            const paymentIntent = await this.stripeGateway.paymentIntents.create({
                amount: price,
                currency: String(user.currency).toLocaleLowerCase(),
                confirm: true,
                payment_method_data: {
                    type: "pix",
                    billing_details: {
                        name: user.username
                    }
                }
            });

            return paymentIntent;
            
        }catch(error: any) {
            throw new BadGatewayException(`Gateway error: ${error.message}`);
        }

    }
    
}