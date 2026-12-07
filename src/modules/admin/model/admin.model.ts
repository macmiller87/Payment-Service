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

    async updateUserId(product_id: string, user_id: string): Promise<Product | null> {
        const update = await this.prismaService.products.update({
            where: {
                id: product_id
            },
            data: {
                user_id: user_id
            }
        });

        if(update) {

            return new Product({
                id: update.id,
                name: update.name,
                price: Number(update.price),
                quantity: update.quantity,
                createdAt: update.createdAt,
                user_id: String(update.user_id)
            });

        }

        return update;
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

    async findProductById(product_id: string): Promise<Product | null> {
        const find = await this.prismaService.products.findFirst({
            where: {
                id: product_id
            }
        });

        if(find) {

            return new Product({
                id: find.id,
                name: find.name,
                price: Number(find.price),
                quantity: find.quantity,
                createdAt: find.createdAt,
                user_id: String(find.user_id)
            });

        }

        return find;
    }

}