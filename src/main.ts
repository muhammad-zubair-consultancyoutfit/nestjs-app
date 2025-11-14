import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Chatee App API')
    .setDescription('API documentation for the Chatee App')
    .setVersion('1.0')
    .addBearerAuth() // enables JWT auth in Swagger UI
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Swagger UI at http://localhost:3000/api
  await app.listen(process.env.PORT ?? 3030);
}
bootstrap();
