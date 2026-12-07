import { BuyProduc, IBuyProductDTO } from "../entity/buyProduct.entity.ts";

export abstract class IBuyProductModel {
    abstract buyProduct(data: IBuyProductDTO): Promise<BuyProduc>;
    abstract findPaymentByID(payment_id: string): Promise<BuyProduc | null>;
}