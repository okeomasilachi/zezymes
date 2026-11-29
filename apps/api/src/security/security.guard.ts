import {
  Injectable,
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/node";

const hasRealKey =
  typeof process.env.ARCJET_KEY === "string" &&
  process.env.ARCJET_KEY.startsWith("ajkey_");

const mode = hasRealKey ? "LIVE" : "DRY_RUN";

// General API Arcjet instance
const ajGeneral = arcjet({
  key: process.env.ARCJET_KEY || "ajkey_dry_run_placeholder",
  characteristics: ["ip.src"],
  rules: [
    shield({ mode }),
    detectBot({
      mode,
      allow: ["CATEGORY:SEARCH_ENGINE", "CATEGORY:PREVIEW", "POSTMAN", "CURL"],
    }),
    tokenBucket({
      mode,
      refillRate: 60,
      interval: 60,
      capacity: 120,
    }),
  ],
});

// Stricter Arcjet instance for auth & checkout endpoints
const ajStrict = arcjet({
  key: process.env.ARCJET_KEY || "ajkey_dry_run_placeholder",
  characteristics: ["ip.src"],
  rules: [
    shield({ mode }),
    tokenBucket({
      mode,
      refillRate: 10,
      interval: 60,
      capacity: 20,
    }),
  ],
});

@Injectable()
export class SecurityGuard implements CanActivate {
  private readonly logger = new Logger(SecurityGuard.name);

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (!hasRealKey) {
      // Dry-run mode when ARCJET_KEY is not yet configured
      return true;
    }

    const req = context.switchToHttp().getRequest();
    const path: string = req.originalUrl || req.url || "";
    const isSensitive =
      path.startsWith("/api/auth") ||
      path.startsWith("/api/payments") ||
      (path.startsWith("/api/orders") && req.method === "POST");

    try {
      const client = isSensitive ? ajStrict : ajGeneral;
      const decision = await client.protect(req, { requested: 1 });

      if (decision.isDenied()) {
        if (decision.reason.isRateLimit()) {
          throw new HttpException(
            "Too many requests. Please slow down.",
            HttpStatus.TOO_MANY_REQUESTS,
          );
        }
        if (decision.reason.isBot()) {
          throw new HttpException(
            "Automated bot traffic is not permitted.",
            HttpStatus.FORBIDDEN,
          );
        }
        throw new HttpException(
          "Request blocked by security policy.",
          HttpStatus.FORBIDDEN,
        );
      }
      return true;
    } catch (err) {
      if (err instanceof HttpException) throw err;
      this.logger.warn(`Arcjet evaluation skipped: ${(err as Error).message}`);
      return true;
    }
  }
}
