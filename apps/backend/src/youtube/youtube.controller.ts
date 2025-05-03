import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { SystemGuard } from '../auth/guards/system.guard';
import { YoutubeService } from './youtube.service';

@Controller('youtube')
export class YoutubeController {
  constructor(private readonly youtubeService: YoutubeService) {}

  @Get('resources')
  @UseGuards(JwtAuthGuard, SystemGuard('youtube'))
  async getProtectedResources(@Req() req) {
    return this.youtubeService.getUserResources(req.user.sub);
  }
}
