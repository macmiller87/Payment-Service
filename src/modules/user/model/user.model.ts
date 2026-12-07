import { IUserModel } from './implementation-IUserModel/IUserModel.ts';
import { PrismaService } from '../../../prismaORM/prismaService.ts';
import { IUsersDTO, Users } from './entity/user.entity.ts';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserModel implements IUserModel {

    constructor(private readonly prismaService: PrismaService) {}
    
    async create(data: IUsersDTO): Promise<Users> {
        const create = await this.prismaService.users.create({
            data: {
                username: data.username,
                password: data.password,
                userWallet: {
                    create: {
                        user_id: data.id,
                        balance: data.userWallet?.balance,
                        currency: String(data.userWallet?.currency)
                    }
                }
            },
            include: {
                userWallet: true
            }
        });

        return new Users({
            id: create.id,
            username: create.username,
            password: create.password,
            userWallet: {
                user_id: create.id,
                balance: Number(create.userWallet?.balance),
                currency: create.userWallet?.currency
            }
        });

    }

    async findUserByName(username: string): Promise<Users | null> {
        const find = await this.prismaService.users.findUnique({
            where: {
                username: username
            },
            include: {
                userWallet: true
            }
        });

       if(find != null) {

            return new Users({
                id: find.id,
                username: find.username,
                password: find.password,
                userWallet: {
                    user_id: find.id,
                    balance: Number(find.userWallet?.balance),
                    currency: find.userWallet?.currency
                }
            });

       }

       return find;
    }

    async findUserById(user_id: string): Promise<Users | null> {
        const find = await this.prismaService.users.findFirst({
            where: {
                id: user_id
            },
            include: {
                userWallet: true
            }
        });

        if(find) {
            
            return new Users({
                id: find.id,
                username: find.username,
                password: find.password,
                userWallet: {
                    user_id: find.id,
                    balance: Number(find.userWallet?.balance),
                    currency: find.userWallet?.currency
                }
            });
        }

        return find;
    }

    async updateUserBalance(user_id: string, balance: number): Promise<Users | null> {
        const update = await this.prismaService.users.update({
            where: {
                id: user_id
            },
            data: {
                userWallet: {
                    update: {
                        balance: balance
                    }
                }
            },
            include: {
                userWallet: true
            }

        });

        if(update) {

            return new Users({
                id: update.id,
                username: update.username,
                password: update.password,
                userWallet: {
                    user_id: update.id,
                    balance: Number(update.userWallet?.balance),
                    currency: update.userWallet?.currency
                }
            });

        }

        return update;
    }

}