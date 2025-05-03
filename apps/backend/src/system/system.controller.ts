import { Controller, Post, UseGuards, Req, Body } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { SystemService } from './system.service';

@Controller('system')
export class SystemController {
  constructor(private readonly systemService: SystemService) {}

  @Post('validate')
  @UseGuards(JwtAuthGuard)
  async validateSystem(
    @Req() req,
    @Body() body: { system: string }
  ) {
    const { sub: userId } = req.user;
    
    // Token automatically validated by JwtAuthGuard
    await this.systemService.registerActiveSystem(userId, body.system);
    
    return {
      valid: true,
      systems: await this.systemService.getUserSystems(userId)
    };
  }
}
