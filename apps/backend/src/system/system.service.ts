import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class SystemService {
  constructor(private readonly redisService: RedisService) {}

  async registerActiveSystem(userId: string, system: string) {
    await this.redisService.sadd(`user:${userId}:systems`, system);
    await this.redisService.expire(`user:${userId}:systems`, 3600);
  }

  async getUserSystems(userId: string): Promise<string[]> {
    return this.redisService.smembers(`user:${userId}:systems`);
  }
}
