import { AppError } from "../errors/appError.ts";

export async function userData(username: string, password: string, balance?: number, currency?: string) {

    if(username === "" || password === "" || currency === "") {
        throw new AppError("All fields must be filled in.", 401);
    }

    if(typeof(username) != "string" || typeof(password) != "string" || typeof(currency) !== "string") {
        throw new AppError("All datas must be 'strings'.", 401);
    }

    if(typeof(balance) != "number") {
        throw new AppError("Balance field must be a 'number'.", 401);
    }

    return true;
}