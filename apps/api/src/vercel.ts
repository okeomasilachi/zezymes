import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { ExpressAdapter } from "@nestjs/platform-express";
import helmet from "helmet";
import express from "express";
import { AppModule } from "./app.module";
import { getAuth, getBetterAuthNode } from "./auth/auth.config";

const server = express();
let initPromise: Promise<typeof server> | null = null;

async function bootstrapServer() {
  if (!initPromise) {
    initPromise = (async () => {
      const [auth, { toNodeHandler }] = await Promise.all([
        getAuth(),
        getBetterAuthNode(),
      ]);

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
      return server;
    })();
  }
  return initPromise;
}

export default async function handler(req: any, res: any) {
  const srv = await bootstrapServer();
  return srv(req, res);
}
