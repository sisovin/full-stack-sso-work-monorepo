import { Controller, Post, UseGuards, Request, Get, Req, Res, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtGuard } from './guards/jwt.guard';
import { GoogleGuard } from './guards/google.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './decorators/roles.decorator';
import { Public } from './decorators/public.decorator';
import { JwtAuthGuard } from './guards/jwt.guard';
import { SystemService } from '../system/system.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly systemService: SystemService
  ) {}

  @Public()
  @Post('login')
  async login(@Request() req) {
    return this.authService.login(req.user);
  }

  @UseGuards(JwtGuard)
  @Post('logout')
  async logout(@Request() req) {
    // Implement logout logic here
  }

  @Public()
  @Get('google')
  @UseGuards(GoogleGuard)
  async googleAuth(@Req() req) {}

  @Public()
  @Get('google/redirect')
  @UseGuards(GoogleGuard)
  async googleAuthRedirect(@Req() req, @Res() res) {
    const result = await this.authService.googleLogin(req);
    res.redirect('/dashboard');
  }

  @Roles('ADMIN')
  @UseGuards(JwtGuard, RolesGuard)
  @Get('admin')
  async adminEndpoint(@Request() req) {
    return 'Admin content';
  }

  @Get('validate')
  @UseGuards(JwtAuthGuard)
  async validateToken(@Req() req) {
    const userId = req.user.sub;
    await this.authService.registerActiveSystem(userId, 'Gmail');
    return { valid: true };
  }

  @Get('inbox')
  @UseGuards(JwtAuthGuard)
  async getInbox(@Req() req) {
    return this.authService.fetchInbox(req.user.email);
  }

  @Get('verify')
  @UseGuards(JwtAuthGuard)
  async verifySession(@Req() req) {
    const valid = await this.authService.isValidSession(req.user.sub);
    return { valid, user: req.user };
  }

  @Get('verify-session')
  @UseGuards(JwtAuthGuard)
  async verifySession(@Req() req) {
    const sessionActive = await this.sessionService.checkSession(req.user.sub);
    return { 
      isAuthenticated: sessionActive,
      user: sessionActive ? req.user : null
    };
  }

  @Post('validate-system')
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
