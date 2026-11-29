import { SetMetadata, createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AppRole } from "./auth.config";

export const ROLES_KEY = "roles";
export const Roles = (...roles: AppRole[]) => SetMetadata(ROLES_KEY, roles);

export const PUBLIC_KEY = "isPublic";
export const Public = () => SetMetadata(PUBLIC_KEY, true);

export interface RequestUser {
  id: string;
  email: string;
  name: string;
  role: AppRole;
  emailVerified: boolean;
  image?: string | null;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): RequestUser | undefined => {
    const req = ctx.switchToHttp().getRequest();
    return req.user;
  },
);
