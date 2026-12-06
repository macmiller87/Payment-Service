import { AuthGuard } from '../../../utils/authGuard/auth.guard.ts';
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AdminService } from '../service/admin.service.ts';
import type { Admin } from '../model/entity/admin.ts';
import { Product } from '../model/entity/product.ts';

@Controller("api/admin")
export class AdminController {

    constructor(private AdminService: AdminService) {}

    @Post()
    async create(@Body() data: Admin){
        const { id, name } = await this.AdminService.create(data);

        return {
            id,
            name
        }

    }

    @Post("/login")
    async login(@Body() data: Admin){
        const resp = await this.AdminService.login(data);

        return {
            admin: {
                id: resp.admin.id,
                name: resp.admin.name,
                token: resp.token
            },

        }

    }

    @UseGuards(AuthGuard)
    @Post("/product")
    async Product(@Body() data: Product){
        const { id, name, price, quantity, createdAt, user_id } = await this.AdminService.product(data);
        
        return {
            id,
            name,
            price,
            quantity,
            createdAt,
            user_id
        }
        
    }

}
