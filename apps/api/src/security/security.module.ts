import { Global, Module } from "@nestjs/common";
import { SecurityGuard } from "./security.guard";
import { AuditService } from "./audit.service";

@Global()
@Module({
  providers: [SecurityGuard, AuditService],
  exports: [SecurityGuard, AuditService],
})
export class SecurityModule {}
