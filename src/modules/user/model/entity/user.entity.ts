import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export interface IUsersDTO {
    id?: string | undefined;
    username: string;
    password: string;
    userWallet?: {
        balance?: number;
        user_id?: string;
        currency?: string;
    };
}

export class Users implements IUsersDTO {
  #id?: string;
  #username: string;
  #password: string;
  #userWallet?: {
    user_id?: string;
    balance?: number;
    currency?: string;
  };

  constructor(props: IUsersDTO) {
    this.#id = props.id;
    this.#username = props.username;
    this.#password = props.password;
    this.#userWallet = props.userWallet;
  }

  public set id(id: string | undefined) {
    this.#id = id;
  }

  @ApiPropertyOptional({ type: String })
  public get id(): string | undefined {
    return this.#id;
  }

  public set username(username: string) {
    this.#username = username;
  }

  @ApiProperty()
  public get username() {
    return this.#username;
  }

  public set password(password: string) {
    this.#password = password;
  }

  @ApiProperty()
  public get password() {
    return this.#password;
  }

  public set user_id(user_id: string | undefined) {
    if (this.#userWallet && user_id !== undefined) {
      this.#userWallet.user_id = user_id;
    }
  }

  @ApiProperty({ type: String })
  public get user_id(): string | undefined {
    return this.#userWallet?.user_id;
  }

  public set balance(balance: number | undefined) {
    if(this.#userWallet) {
      this.#userWallet.balance = balance;
    }
  }

  @ApiPropertyOptional({ type: Number })
  public get balance(): number | undefined {
    return this.#userWallet?.balance;
  }

  public set currency(currency: string | undefined) {
    if(this.#userWallet) {
      this.#userWallet.currency = currency;
    }
  }

  @ApiPropertyOptional({ type: String })
  public get currency(): string | undefined {
    return this.#userWallet?.currency;
  }
  
}