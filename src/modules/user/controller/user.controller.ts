import { ApiCreatedResponse, ApiExtraModels, getSchemaPath } from '@nestjs/swagger';
import { UserService } from '../service/user.service.ts';
import { Body, Controller, Post } from '@nestjs/common';
import { Users } from '../model/entity/user.entity.ts';

@ApiExtraModels(Users)
@Controller("api/user")
export class UserController {

    constructor(private userService: UserService) {}

    @Post()
    @ApiCreatedResponse({
        type: Users
    })
    async create(@Body() data: Users) {
        const { id, username, currency, balance} = await this.userService.create(data);

        return {
            id,
            username,
            balance,
            currency
        }

    }

    @Post("/login")
    @ApiCreatedResponse({
        schema: {
            allOf: [
                { $ref: getSchemaPath(Users) },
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
    async login(@Body() data: Users){
        const resp = await this.userService.login(data);

        return {
            user: {
                id: resp.user.id,
                username: resp.user.username,
                balance: resp.user.balance,
                currency: resp.user.currency,
                token: resp.token
            },

        }

    }

}
