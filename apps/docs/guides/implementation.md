# SSO Implementation Guide

## Introduction

This guide provides a step-by-step approach to implementing Single Sign-On (SSO) in your application. It includes code examples and configuration details to help you get started.

## Prerequisites

Before you begin, ensure you have the following:
- A working knowledge of your application's authentication system
- Access to your application's source code
- Necessary credentials for the SSO provider (e.g., Google, Facebook)

## Step 1: Set Up the SSO Provider

1. Register your application with the SSO provider.
2. Obtain the client ID and client secret from the provider.
3. Configure the callback URL in the provider's settings.

## Step 2: Configure Your Application

1. Install the necessary libraries for SSO integration (e.g., Passport.js for Node.js applications).
2. Add the SSO provider's configuration to your application's environment variables.

```env
# .env file
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback
```

3. Update your application's authentication service to include the SSO provider.

```typescript
// auth.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';
import * as argon2 from 'argon2';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly redisService: RedisService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user && await argon2.verify(user.password, pass)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async googleLogin(req) {
    if (!req.user) {
      return 'No user from google';
    }

    return {
      message: 'User information from google',
      user: req.user
    };
  }

  async createSession(userId: string) {
    await this.redisService.set(`session:${userId}`, 'active', 'EX', 86400);
  }

  async registerActiveSystem(userId: string, system: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        activeSystems: {
          push: system,
        },
      },
    });
  }

  async isValidSession(userId: string) {
    return await this.redisService.exists(`sso:${userId}`);
  }

  async checkActiveSession(userId: string) {
    return this.redisService.exists(`sso:session:${userId}`);
  }
}
```

## Step 3: Implement the SSO Routes

1. Add routes for initiating and handling the SSO authentication flow.

```typescript
// auth.controller.ts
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
```

## Step 4: Test the SSO Integration

1. Verify that the SSO login flow works as expected.
2. Ensure that users can log in using their SSO credentials.
3. Test the logout functionality to ensure sessions are properly terminated.

## Conclusion

By following this guide, you should have successfully implemented SSO in your application. This will provide a seamless and secure authentication experience for your users.

For more information on the benefits of SSO, refer to the [Core Benefits of Single Sign-On (SSO)](../features/benefits.md) documentation.
