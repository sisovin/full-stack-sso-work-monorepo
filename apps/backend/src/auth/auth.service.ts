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
