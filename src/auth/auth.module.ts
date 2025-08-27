import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { SessionSerializer } from './session.serializer';
import { UsersModule } from 'src/users/users.module';
import { StudentTypeModule } from 'src/student-type/student-type.module';
import { TypesModule } from 'src/types/types.module';
import { StudentModule } from 'src/student/student.module';
import { TeacherModule } from '../teacher/teacher.module';

@Module({
  imports: [
    forwardRef(() => UsersModule),
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '50000000s' },
    }),
    StudentTypeModule,
    TypesModule,
    StudentModule,
    forwardRef(() => TeacherModule),
  ],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    SessionSerializer,
    {
      provide: 'AUTH_SERVICE',
      useClass: AuthService,
    },
  ],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
