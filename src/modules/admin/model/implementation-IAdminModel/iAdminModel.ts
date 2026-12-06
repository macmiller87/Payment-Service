import { IProductDTO, Product } from "../entity/product.ts";
import { Admin, IAdminDTO } from "../entity/admin.ts";

export abstract class IAdminModel {
    abstract create(data: IAdminDTO): Promise<Admin>;
    abstract createProduct(data: IProductDTO): Promise<Product>;
    abstract findAdminByName(name: string): Promise<Admin | null>;
}