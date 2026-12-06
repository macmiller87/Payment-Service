export interface IAdminDTO {
    id?: string;
    name: string;
    password: string
}

export class Admin implements IAdminDTO {
    #id?: string;
    #name: string;
    #password: string;

    constructor(props: IAdminDTO) {
        this.id = props.id;
        this.name = props.name;
        this.password = props.password
    }

    public set id(id: string | undefined) {
        this.#id = id;
    }

    public get id(): string | undefined {
        return this.#id;
    }

    public set name(name: string) {
        this.#name = name;
    }

    public get name(): string {
        return this.#name;
    }

    public set password(password: string) {
        this.#password = password;
    }

    public get password(): string {
        return this.#password;
    }

}