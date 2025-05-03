import { Injectable, CanActivate, ExecutionContext, Inject } from '@nestjs/common';

@Injectable()
export class SystemGuard implements CanActivate {
  constructor(@Inject('SYSTEM') private requiredSystem: string) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const systems = this.getActiveSystems(user);
    return systems.includes(this.requiredSystem);
  }

  private getActiveSystems(user: any): string[] {
    // Assuming user has a property 'activeSystems' which is an array of strings
    return user.activeSystems || [];
  }
}
