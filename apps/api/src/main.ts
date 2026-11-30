import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import helmet from "helmet";
import express from "express";
import { AppModule } from "./app.module";
import { getAuth, getBetterAuthNode } from "./auth/auth.config";

async function bootstrap() {
  const [auth, { toNodeHandler }] = await Promise.all([
    getAuth(),
    getBetterAuthNode(),
  ]);

  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
  });

  const expressApp = app.getHttpAdapter().getInstance();

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  app.enableCors({
    origin: [
      process.env.APP_URL || "http://localhost:3000",
      "https://zezymes.vercel.app",
      "http://localhost:3000",
    ],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "x-paystack-signature"],
  });

  expressApp.all("/api/auth/*splat", toNodeHandler(auth));

  expressApp.use(
    express.json({
      verify: (req: any, _res, buf) => {
        req.rawBody = buf.toString("utf8");
      },
    }),
  );
  expressApp.use(express.urlencoded({ extended: true }));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix("api");

  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`🚀 Zenith Energy Enzymes NestJS API running on: http://localhost:${port}/api`);
}

bootstrap();
