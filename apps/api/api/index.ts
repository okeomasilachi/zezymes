import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { ExpressAdapter } from "@nestjs/platform-express";
import { toNodeHandler } from "better-auth/node";
import helmet from "helmet";
import express from "express";
import { AppModule } from "../src/app.module";
import { auth } from "../src/auth/auth.config";

const server = express();
let isInitialized = false;

async function bootstrapServer() {
  if (isInitialized) return server;

  const app = await NestFactory.create(AppModule, new ExpressAdapter(server), {
    bodyParser: false,
  });

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  app.enableCors({
    origin: [
      process.env.APP_URL || "https://zezymes.vercel.app",
      "https://zezymes.vercel.app",
      "http://localhost:3000",
    ],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "x-paystack-signature"],
  });

  // Mount Better Auth handler BEFORE express.json()
  server.all("/api/auth/*splat", toNodeHandler(auth));

  server.use(
    express.json({
      verify: (req: any, _res, buf) => {
        req.rawBody = buf.toString("utf8");
      },
    }),
  );
  server.use(express.urlencoded({ extended: true }));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.setGlobalPrefix("api");
  await app.init();

  isInitialized = true;
  return server;
}

export default async function handler(req: any, res: any) {
  const srv = await bootstrapServer();
  return srv(req, res);
}
