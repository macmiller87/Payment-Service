import { SwaggerModule, DocumentBuilder, SwaggerDocumentOptions } from '@nestjs/swagger'; 
import { AppError } from './utils/errors/appError.ts';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.ts';
import * as express from "express";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle("API-Payment-Service")
    .setDescription('This an API for managing a Payment Service')
    .setContact('Macmiller Duarte', '', 'macamagolf@gmail.com')
    .setVersion('1.0')
    .addTag("Admin / User / BuyProduct")
    .addBearerAuth()
    .build();

  const options: SwaggerDocumentOptions = {
    operationIdFactory: (
      controllerKey: string,
      methodKey: string
    ) => methodKey
  };

  const documentFactory = () => SwaggerModule.createDocument(app, config, options);
  
  SwaggerModule.setup("api-doc", app, documentFactory, {
    jsonDocumentUrl: "swagger/json",
  });

  const port = Number(process.env.PORT);

  await app.listen(port);
  
  console.log(`Server is running at ${await app.getUrl()}`);

  app.use((erro: Error, request: express.Request, response: express.Response) => {

    if(erro instanceof AppError) {
        return response.status(erro.statusCode).json({ message: erro.message });
    }

    return response.status(500).json({
        status: "error",
        message: `Internal Server Error ${erro.message}`
    });

  });

}

await bootstrap();
