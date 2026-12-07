import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export interface IProductDTO {
    id?: string;
    name: string;
    price: number;
    quantity: number;
    createdAt?: Date
    user_id?: string
}

export class Product implements IProductDTO {
    #id?: string;
    #name: string;
    #price: number;
    #quantity: number;
    #createdAt?: Date
    #user_id?: string

    constructor(props: IProductDTO) {
        this.#id = props.id;
        this.#name = props.name;
        this.#price = props.price;
        this.#quantity = props.quantity;
        this.#createdAt = props.createdAt;
        this.#user_id = props.user_id;
    }

    public set id(id: string) {
        this.#id = id;
    }

    @ApiPropertyOptional()
    public get id(): string | undefined {
        return this.#id;
    }

    public set name(name: string) {
        this.#name = name;
    }

    @ApiProperty()
    public get name(): string {
        return this.#name;
    }

    public set price(price: number) {
        this.#price = price;
    }

    @ApiProperty()
    public get price(): number {
        return this.#price;
    }

    public set quantity(quantity: number) {
        this.#quantity = quantity;
    }

    @ApiProperty()
    public get quantity(): number {
        return this.#quantity;
    }

     public set createdAt(createdAt: Date) {
        this.#createdAt = createdAt;
    }

    @ApiPropertyOptional()
    public get createdAt(): Date | undefined {
        return this.#createdAt;
    }

    public set user_id(user_id: string) {
        this.#user_id = user_id;
    }

    @ApiPropertyOptional()
    public get user_id(): string | undefined {
        return this.#user_id;
    }

}