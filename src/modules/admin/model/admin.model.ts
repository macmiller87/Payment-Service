import { IAdminModel } from './implementation-IAdminModel/iAdminModel.ts';
import { PrismaService } from '../../../prismaORM/prismaService.ts';
import { IProductDTO, Product } from './entity/product.ts';
import { Admin, IAdminDTO } from './entity/admin.ts';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminModel implements IAdminModel {

    constructor(private readonly prismaService: PrismaService) {}

    async create(data: IAdminDTO): Promise<Admin> {
        const create = await this.prismaService.admin.create({
            data: data
        });

        return new Admin({
            id: create.id,
            name: create.name,
            password: create.password
        });

    }

    async createProduct(data: IProductDTO): Promise<Product> {
        const create = await this.prismaService.products.create({
            data: {
                name: data.name,
                price: data.price,
                quantity: data.quantity,
                user_id: null
            }
        });

        return new Product({
            id: create.id,
            name: create.name,
            price: Number(create.price),
            quantity: create.quantity,
            createdAt: create.createdAt,
            user_id: String(create.user_id)
        });
    }

    async findAdminByName(name: string): Promise<Admin | null> {
        const find = await this.prismaService.admin.findFirst({
            where: {
                name: name
            }
        });

        if(find) {

            return new Admin({
                id: find.id,
                name: find.name,
                password: find.password
            })

        }

        return find;
    }

}