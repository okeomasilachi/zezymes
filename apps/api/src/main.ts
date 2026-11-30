import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { toNodeHandler } from "better-auth/node";
import helmet from "helmet";
import express from "express";
import { AppModule } from "./app.module";
import { auth } from "./auth/auth.config";

async function bootstrap() {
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

  // Mount Better Auth handler BEFORE express.json() so it can read raw streams
  expressApp.all("/api/auth/*splat", toNodeHandler(auth));

  // Standard JSON & URL-encoded body parsing for NestJS routes (preserving rawBody for webhooks)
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
