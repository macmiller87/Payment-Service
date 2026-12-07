import { IUserModel } from '../model/implementation-IUserModel/IUserModel.ts';
import { adminData } from '../../../utils/datasValidation/adminData.ts';
import { userData } from '../../../utils/datasValidation/userData.ts';
import { jwtService } from '../../../utils/jwt/jwt.service.ts';
import { AppError } from '../../../utils/errors/appError.ts';
import { IUsersDTO, Users } from '../model/entity/user.entity.ts';
import { Injectable } from '@nestjs/common';
import { hash } from 'bcrypt';

@Injectable()
export class UserService {

    constructor(
        private readonly userModel: IUserModel,
        private readonly jwtService: jwtService
    ) {}

    async create(request: IUsersDTO): Promise<Users> {

        const { username, password, userWallet } = request;

        const checkUserData = await userData(username, password, userWallet?.balance, userWallet?.currency);

        if(checkUserData === true) {

            const findUserByName = await this.userModel.findUserByName(username);

            if(!findUserByName) {
                const passwordSalt = Number(process.env.PASSWORD_SALT);
                const passwordHash = await hash(password, passwordSalt); 

                const create = await this.userModel.create({
                    username,
                    password: passwordHash,
                    userWallet: {
                        balance: Number(userWallet?.balance),
                        currency: userWallet?.currency,
                    }
                });

                return create;
            }

            throw new AppError("User already exists !", 401);
        }

        throw checkUserData;
    }

    async login(request: IUsersDTO): Promise<{ user: Users; token: string }> {

        const { username, password } = request;

        const checkUserData = await adminData(username, password);

        if(checkUserData === true) {
            const findUserByName = await this.userModel.findUserByName(username);

            if(findUserByName) {
                const generateToken = await this.jwtService.signUser(findUserByName, password);

                return {
                    user: findUserByName,
                    token: generateToken
                }
            }

            throw new AppError("User Not found !", 404);
        }

        throw checkUserData;
    }

}
