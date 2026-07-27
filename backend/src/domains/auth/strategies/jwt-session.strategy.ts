import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class JwtSessionStrategy extends PassportStrategy(Strategy, 'jwt-session') {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'fallback-secret-key',
    });
  }

  async validate(payload: any) {
    if (payload.role !== 'SESSION') {
      throw new UnauthorizedException('Session token required');
    }
    const session = await this.prisma.gameSession.findUnique({
      where: { id: payload.sub },
    });
    if (!session) {
      throw new UnauthorizedException('Session not found');
    }
    return session;
  }
}
