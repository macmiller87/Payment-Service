## API-Payment-Service

### 💻 Project Description

- This is an API for controlling, managing, and selling different types of Products. It must be possible to create a user (admin and ordinary), log in that user, create a Product and perform CRUD operations, and buy and pay for the product through a simulated `PIX` mock-payment, as similar as possible to an official gateway like `Stripe`.

### 🚀 Technologies

- TypeScript / Node.js (v26.13.0 LTS)
- NestJS
- PostgreSQL
- Prisma ORM
- Docker
- Stoplight Prism
- JSON Web Token (JWT)
- Bcrypt
- Nest/AuthGuard
- Nest/Swagger
- Stripe Payments

### 🚀 Endpoints

- Use an HTTP request client such as `Insomnia`, `Postman`, or the `Thunder Client` extension on VS Code IDE to test all the following endpoints.

#### Admin

###### POST: `/api/admin`

- Requires 2 parameters sent via HTTP body:

- `name`: string
- `password`: string

###### POST: `/api/admin/login`

- Requires 2 parameters sent via HTTP body:

- `name`: string
- `password`: string

###### POST: `/api/admin/product`

- Requires 3 parameters sent via HTTP body, and a `Bearer` token in the header set as `adminToken` (configured as an environment variable):

- `name`: string
- `price`: number/decimal
- `quantity`: number/int

#### User

###### POST: `/api/user`

- Requires 5 parameters sent via HTTP body:

- `username`: string
- `password`: string
- `userWallet`: {
    `balance`: number/decimal,
    `currency`: string
  }

###### POST: `/api/user/login`

- Requires 2 parameters sent via HTTP body:

- `username`: string
- `password`: string

#### BuyProduct

###### POST: `/api/buyProduct`

- Requires 2 parameters sent via HTTP query, and a `Bearer` token in the header set as `userToken` (configured as an environment variable):

- `product_id`: string
- `user_id`: string

###### GET: `/api/buyProduct/:payment_id`

- Requires 1 parameter (`payment_id`), and a `Bearer` token in the header set as `userToken` (configured as an environment variable):

- `payment_id`: string

### 🛠️ About `.env.example` file

- Make sure that all the environment variables are filled with the right configurations. After doing so, rename this file from `.env.example` to `.env`, or create a new one — this is very `IMPORTANT` for everything to work properly.
- `IMPORTANT`: Required whenever you want to run the application.
- `IMPORTANT`: Finally, after filling in the values of the variables, replace the placeholders with the corresponding values in the `DATABASE_URL` variable.

### 🛠️🚀 How to run this application

- After checking the previous steps, if you have Docker installed (if not, you will need to install it), just run the command `yarn docker:up`. Wait until Docker is up and running, then run `yarn setup:prisma`. Note that this only needs to be run the first time to configure `Prisma ORM`, and then you can run `yarn start`.
- Note: If you are using a different package manager (such as `npm`, `pnpm`, etc.), just replace `yarn` in the previous steps.
- Then, you can run `npx prisma studio` to view and work with your database and migrations.

### 📚 About the architecture of the application

- This app was created following a layered architecture similar to `MVC` (Controllers, Services, and ORM/Repositories), keeping good organization and separation of responsibilities across layers to make maintenance and future feature implementations easier.
- For the payment simulation, a dedicated Docker container (`payment-gateway-mock`) runs **Stoplight Prism** on port `4010` using a custom OpenAPI specification (`pix-gateway.yml`), acting as a mock server for the **Stripe** gateway.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Client (Insomnia / Postman)
    participant Controller as BuyProductController
    participant Service as BuyProductService
    participant DB as PostgreSQL (database:5432)
    participant Prism as Stoplight Prism (payment-gateway-mock:4010)

    Note over Client,Prism: Purchase & Payment Flow
    Client->>Controller: POST /api/buyProduct?product_id=...&user_id=... (Bearer userToken)
    Controller->>Service: buyProduct(product_id, user_id)
    
    Service->>DB: Find Product (Products) & User + Wallet (Users / UserWallet)
    DB-->>Service: Return product price & user balance

    alt Insufficient Balance
        Service-->>Client: HTTP 401 (Insufficient balance error)
    else Sufficient Balance
        rect rgb(240, 248, 255)
            Note over Service,Prism: Mocked Stripe / PIX Gateway (pix-gateway.yml)
            Service->>Prism: PaymentGatewayService.makePaymentByGateway(price, user)
            Prism-->>Service: Mock Payment Intent (gateway_id, status, currency, payment_method_types, latest_charge, created)
        end

        Service->>DB: Link user_id to Product (Products)
        Service->>DB: Deduct price & update balance (UserWallet)
        Service->>DB: Save receipt (Product_Purchased_By_Payment_Gateway)
        DB-->>Service: Return saved purchase record
        Service-->>Controller: Return BuyProduc DTO
        Controller-->>Client: HTTP 201 Created
    end

    Note over Client,DB: Payment Receipt Lookup
    Client->>Controller: GET /api/buyProduct/:payment_id (Bearer userToken)
    Controller->>Service: findProductPurchased(payment_id)
    Service->>DB: Query Product_Purchased_By_Payment_Gateway by payment_id
    DB-->>Service: Return payment record
    Service-->>Controller: Return BuyProduc DTO
    Controller-->>Client: HTTP 200 OK
```

### 📦 How to run the Database Interface of Prisma ORM

- To run it, just type `npx prisma studio` in a terminal window.

### 🚀 How to run the Swagger Documentation of this application

- With the application already running, open your web browser and go to: `http://localhost:PORT/api-doc`
- Hint: To view the JSON schema of the Swagger documentation, go to: `http://localhost:PORT/swagger/json`
