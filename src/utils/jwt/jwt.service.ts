import { ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { IAdminDTO } from "../../modules/admin/model/entity/admin.ts";
import { IUsersDTO } from "../../modules/user/model/entity/user.entity.ts";
import { AppError } from "../errors/appError.ts";
import { SignOptions } from "jsonwebtoken";
import { compare } from "bcrypt";
import pkg from "jsonwebtoken";
const { sign, verify } = pkg;

@Injectable()
export class jwtService {

    async signAdmin(admin: IAdminDTO, password: string): Promise<string> {

        const checkPassword = await compare(password, admin.password);

        if(checkPassword) {

            const payload = { 
                sub: admin.id,
                name: admin.name
            }

            const secret = String(process.env.SECRET);
            const expiresIn = process.env.EXPIRES_IN as SignOptions["expiresIn"];

            const accessToken = sign({ payload }, secret, {
                subject: admin.id,
                expiresIn: expiresIn,
                audience: "ADMIN"
            });

            return accessToken;
        }

        throw new AppError("Password Incorrect !", 401);
    }

    async signUser(user: IUsersDTO, password: string): Promise<string> {

        const checkPassword = await compare(password, user.password);

        if(checkPassword) {

            const payload = { 
                sub: user.id,
                name: user.username
            }

            const secret = String(process.env.SECRET);
            const expiresIn = process.env.EXPIRES_IN as SignOptions["expiresIn"];

            const accessToken = sign({ payload }, secret, {
                subject: user.id,
                expiresIn: expiresIn,
                audience: "USER"
            });

            return accessToken;
        }

        throw new AppError("Password Incorrect !", 401);
    }

    async verify(token: string, requiredAudiences: string[]): Promise<boolean | undefined> {

        try {
            const secret = String(process.env.SECRET);

            const checkToken = verify(token, secret, {
                audience: requiredAudiences as [string, ...string[]]
            });

            if(checkToken) {
                return true;
            }

        }catch(error: any) {

            if(error.message === "jwt expired") {
                throw new UnauthorizedException("Token expired !");
            }

            if(error.message === "jwt malformed") {
                throw new UnauthorizedException("Token malformed or Invalid token !");
            }

            if(error.message === "invalid signature") {
                throw new UnauthorizedException("Invalid signature !");
            }

            if(error.message === "invalid token") {
                throw new UnauthorizedException("Invalid token !");
            }

            if (error.message?.includes("jwt audience invalid")) {
                throw new ForbiddenException("This token doesn't have access to this route !");    
            }

        }

    }
   
}