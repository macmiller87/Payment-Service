import { ApiCreatedResponse, ApiExtraModels, getSchemaPath } from '@nestjs/swagger';    
import { Audience } from '../../../utils/authGuard/audience.decorator.ts';
import { AuthGuard } from '../../../utils/authGuard/auth.guard.ts';
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AdminService } from '../service/admin.service.ts';
import { Product } from '../model/entity/product.ts';
import { Admin } from '../model/entity/admin.ts';

@ApiExtraModels(Admin)
@Controller("api/admin")
export class AdminController {

    constructor(private AdminService: AdminService) {}

    @Post()
    @ApiCreatedResponse({
        type: Admin
    })
    async create(@Body() data: Admin){
        const { id, name } = await this.AdminService.create(data);

        return {
            id,
            name
        }

    }

    @Post("/login")
    @ApiCreatedResponse({
        schema: {
            allOf: [
                { $ref: getSchemaPath(Admin) },
                {
                    properties: {
                        token: {
                        type: 'string',
                        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                        },
                    },
                    required: ['token'],
                },
            ],
        }
    })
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
    @Audience("ADMIN")
    @Post("/product")
    @ApiCreatedResponse({
        type: Product
    })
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
