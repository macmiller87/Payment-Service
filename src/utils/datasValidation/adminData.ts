import { AppError } from "../errors/appError.ts";

export async function adminData(name: string, password: string) {

    if(name === "" || password === "") {
        return new AppError("All fields must be filled in.", 401);
    }

    if(typeof(name) != "string" || typeof(password) != "string") {
        return new AppError("All datas must be 'strings'.", 401);
    }

    return true;
}