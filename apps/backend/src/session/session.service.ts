import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class SessionService {
  constructor(private readonly redisService: RedisService) {}

  async checkSession(userId: string): Promise<boolean> {
    return this.redisService.exists(`sso:session:${userId}`);
  }
}
