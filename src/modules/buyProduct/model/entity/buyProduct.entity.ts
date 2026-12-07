import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export interface IBuyProductDTO {
    id?: string;
    product_id: string;
    user_id: string;
    gateway_id: string;
    status: string;
    amount: number;
    amountReceived: number;
    currency: string
    paymentMethodTypes: string;
    latestCharge: string
    created: number;
}

export class BuyProduc implements IBuyProductDTO {
    #id?: string;
    #product_id: string;
    #user_id: string;
    #gateway_id: string;
    #status: string;
    #amount: number;
    #amountReceived: number;
    #currency: string;
    #paymentMethodTypes: string;
    #latestCharge: string;
    #created: number;

    constructor(props: IBuyProductDTO) {
        this.#id = props.id;
        this.#product_id = props.product_id;
        this.#user_id = props.user_id;
        this.#gateway_id = props.gateway_id;
        this.#status = props.status;
        this.#amount = props.amount;
        this.#amountReceived = props.amountReceived;
        this.#currency = props.currency;
        this.#paymentMethodTypes = props.paymentMethodTypes;
        this.#latestCharge = props.latestCharge;
        this.#created = props.created;
    }

    public set id(id: string) {
        this.#id = id;
    }

    @ApiPropertyOptional()
    public get id(): string | undefined{
        return this.#id;
    }

    public set product_id(product_id: string) {
        this.#product_id = product_id;
    }

    @ApiProperty()
    public get product_id(): string {
        return this.#product_id;
    }

    public set user_id(user_id: string) {
        this.#user_id = user_id;
    }

    @ApiProperty()
    public get user_id(): string {
        return this.#user_id;
    }

    public set gateway_id(gateway_id: string) {
        this.#gateway_id = gateway_id;
    }

    @ApiProperty()
    public get gateway_id(): string {
        return this.#gateway_id;
    }

    public set status(status: string) {
        this.#status = status;
    }

    @ApiProperty()
    public get status(): string {
        return this.#status;
    }

    public set amount(amount: number) {
        this.#amount = amount;
    }

    @ApiProperty()
    public get amount(): number {
        return this.#amount;
    }
    
    public set amountReceived(amountReceived: number) {
        this.#amountReceived = amountReceived;
    }

    @ApiProperty()
    public get amountReceived(): number {
        return this.#amountReceived;
    }

    public set currency(currency: string) {
        this.#currency = currency;
    }

    @ApiProperty()
    public get currency(): string {
        return this.#currency;
    }

    public set paymentMethodTypes(paymentMethodTypes: string) {
        this.#paymentMethodTypes = paymentMethodTypes;
    }

    @ApiProperty()
    public get paymentMethodTypes(): string {
        return this.#paymentMethodTypes;
    }

    public set latestCharge(latestCharge: string) {
        this.#latestCharge = latestCharge;
    }

    @ApiProperty()
    public get latestCharge(): string {
        return this.#latestCharge;
    }

    public set created(created: number) {
        this.#created = created;
    }

    @ApiProperty()
    public get created(): number {
        return this.#created;
    }

}