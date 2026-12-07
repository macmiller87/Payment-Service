import { CanActivate, ExecutionContext, Injectable, UnauthorizedException,  } from "@nestjs/common";
import { AUDIENCE_KEY } from "./audience.decorator.ts";
import { jwtService } from "../jwt/jwt.service.ts";
import { Reflector } from "@nestjs/core";
import type { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {

    constructor(
        private readonly jwtService: jwtService,
        private reflector: Reflector,
    ) {}
    
    async canActivate(context: ExecutionContext): Promise<boolean> {

        const requiredAudiences = this.reflector.getAllAndOverride<string[]>(
            AUDIENCE_KEY,
            [context.getHandler(), context.getClass()],
        );
        
        const request = context.switchToHttp().getRequest();

        const token = this.extractTokenFromHeader(request);

        if(!token) {
            throw new UnauthorizedException("Token not provided !");
        }

        const payload = await this.jwtService.verify(token, requiredAudiences);

        if(payload) {
            request['user'] = payload;
            return true;
        }

        return false;
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }

}