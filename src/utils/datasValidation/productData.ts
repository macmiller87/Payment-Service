import { AppError } from "../errors/appError.ts";

export async function productData(name: string, price: number, quantity: number) {

    if(name === "") {
        return new AppError("All fields must be filled in.", 401);
    }

    if(typeof(name) != "string") {
        return new AppError("'Name' field must be a 'string'.", 401);
    }

    if(typeof(price) != "number" || typeof(quantity) != "number") {
        return new AppError("'Price' and 'quantity' fields must a 'number'.", 401);
    }

    return true;
}