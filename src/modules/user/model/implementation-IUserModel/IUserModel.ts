import { IUsersDTO, Users } from "../entity/user.entity.ts";

export abstract class IUserModel {
    abstract create(data: IUsersDTO): Promise<Users>;
    abstract findUserByName(username: string): Promise<Users | null>;
    abstract findUserById(user_id: string): Promise<Users | null>;
    abstract updateUserBalance(user_id: string, balance: number): Promise<Users | null>;
}