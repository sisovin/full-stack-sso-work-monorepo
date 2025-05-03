import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';
import * as session from 'express-session';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['https://gmail.com', 'https://youtube.com'],
    credentials: true,
  });

  app.use(cookieParser());
  app.use(session({
    cookie: {
      domain: '.yourdomain.com',
      sameSite: 'lax',
      secure: true
    }
  }));

  await app.listen(3000);
}
bootstrap();
