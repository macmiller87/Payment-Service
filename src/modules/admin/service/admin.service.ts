import { IAdminModel } from '../model/implementation-IAdminModel/iAdminModel.ts';
import { productData } from '../../../utils/datasValidation/productData.ts';
import { adminData } from '../../../utils/datasValidation/adminData.ts';
import { IProductDTO, Product } from '../model/entity/product.ts';
import { jwtService } from '../../../utils/jwt/jwt.service.ts';
import { AppError } from '../../../utils/errors/appError.ts';
import { Admin, IAdminDTO } from '../model/entity/admin.js';
import { Injectable } from '@nestjs/common';
import { hash } from 'bcrypt';

@Injectable()
export class AdminService {

    constructor(
        private readonly AdminModel: IAdminModel,
        private readonly jwtService: jwtService,
    ) {}

    async create(request: IAdminDTO): Promise<Admin> {

        const { name, password } = request;
        
        const checkAdminDatas = await adminData(name, password);

        if(checkAdminDatas === true) {

            const passwordSalt = Number(process.env.PASSWORD_SALT);
            const passwordHash = await hash(password, passwordSalt);

            const create = await this.AdminModel.create({
                name,
                password: passwordHash
            });

            return create;
        }

        throw checkAdminDatas;
    }

    async login(request: IAdminDTO): Promise<{ admin: Admin; token: string }> {

        const { name, password } = request;
        
        const checkAdminDatas = await adminData(name, password);

        if(checkAdminDatas === true) {
            const findAdminByName = await this.AdminModel.findAdminByName(name);

            if(findAdminByName) {
                const generateToken = await this.jwtService.signAdmin(findAdminByName, password);

                return {
                    admin: findAdminByName,
                    token: generateToken,
                }

            }

            throw new AppError("User Not found !", 404);
        }

        throw checkAdminDatas;
    }

    async product(request: IProductDTO): Promise<Product> {

        const { name, price, quantity } = request;

        const checkProductData = await productData(name, price, quantity);

        if(checkProductData === true) {
            const create = await this.AdminModel.createProduct({
                name,
                price,
                quantity
            });

            return create;
        }

        throw checkProductData;
    }

}
