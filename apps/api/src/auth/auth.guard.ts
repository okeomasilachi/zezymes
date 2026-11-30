import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { getAuth, getBetterAuthNode, AppRole } from "./auth.config";
import { ROLES_KEY, PUBLIC_KEY } from "./decorators";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const req = context.switchToHttp().getRequest();
    const [auth, { fromNodeHeaders }] = await Promise.all([
      getAuth(),
      getBetterAuthNode(),
    ]);

    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (session?.user) {
      req.user = {
        ...session.user,
        role: ((session.user as any).role || "CUSTOMER").toUpperCase() as AppRole,
      };
      req.session = session.session;
    }

    if (isPublic) {
      return true;
    }

    if (!req.user) {
      throw new UnauthorizedException("Authentication required.");
    }

    const requiredRoles = this.reflector.getAllAndOverride<AppRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (requiredRoles && requiredRoles.length > 0) {
      if (!requiredRoles.includes(req.user.role)) {
        throw new ForbiddenException(
          `Access denied. Required role: ${requiredRoles.join(" or ")}.`,
        );
      }
    }

    return true;
  }
}
