import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { HubService } from './hub.service';
import { HubGateway } from './hub.gateway';
import { HubMessage } from './entities/hub-message.entity';
import { TypeEntity } from '../types/entity/Type';
import { WsJwtAuthGuard } from './ws-jwt-auth.guard';
import { UserEntity } from '../users/entity/User';
import { ProfanityFilterService } from './profanity-filter.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([HubMessage, TypeEntity, UserEntity]),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '50000000s' },
    }),
  ],
  providers: [HubService, HubGateway, WsJwtAuthGuard, ProfanityFilterService],
  exports: [HubService],
})
export class HubModule {}
