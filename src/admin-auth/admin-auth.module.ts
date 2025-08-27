import { Module } from '@nestjs/common';
import { AdminAuthService } from './admin-auth.service';
import { AdminAuthController } from './admin-auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AdminJwtStrategy } from './admin-jwt.strategy';
import { AdminGoogleStrategy } from './admin-google.strategy';
import { adminAuthConfig } from './admin-auth.config';

@Module({
  imports: [
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('ADMIN_JWT_SECRET'),
        signOptions: { expiresIn: adminAuthConfig.jwt.expiresIn },
      }),
    }),
  ],
  providers: [
    AdminAuthService,
    AdminJwtStrategy,
    AdminGoogleStrategy,
  ],
  controllers: [AdminAuthController],
  exports: [AdminAuthService, JwtModule],
})
export class AdminAuthModule {} 