import { Injectable, ExecutionContext } from '@nestjs/common';
import { JwtAuthGuard } from './jwt.guard';

@Injectable()
export class ResourceGuard extends JwtAuthGuard {
  async canActivate(context: ExecutionContext) {
    await super.canActivate(context);
    // Additional resource-specific checks
    return true;
  }
}
