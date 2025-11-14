import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';

@Injectable()
export class JwtTokenService {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: NestJwtService,
  ) {}
  async generateToken(
    payload: object,
  ): Promise<{ authToken: string; refreshToken: string }> {
    const secret = this.configService.get<string>('JWT_SECRET');
    const authToken = await this.jwtService.signAsync(payload, {
      secret: secret,
      expiresIn: '1h', // Token expiration time
    });
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: secret,
      expiresIn: '1d', // Token expiration time
    });

    return { authToken, refreshToken };
  }

  async verifyToekn(token: string) {
    try {
      return await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });
    } catch (error) {
      throw new BadRequestException(
        'Invalid token',
        error?.message?.toString() || 'Unknown error',
      );
    }
  }
}
