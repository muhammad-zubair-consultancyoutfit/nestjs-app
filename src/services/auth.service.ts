import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RefreshTokenDto, SignInDto } from 'src/dtos/auth.tdo';
import { User, UserDocument } from 'src/schemas/user.schema';
import { JwtTokenService } from './jwt.service';
import * as bcrypt from 'bcrypt';
import { omit } from 'lodash';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtTokenService: JwtTokenService,
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async signIn(dto: SignInDto) {
    try {
      const user = await this.userModel
        .findOne({ email: dto.email })
        .select('+password')
        .lean();
      if (!user) throw new NotFoundException('User not exist!');

      const isValid = await bcrypt.compare(dto.password, user.password);
      if (!isValid) throw new BadRequestException('Invalid credentials');

      const tokens = await this.jwtTokenService.generateToken({
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      });
      return {
        message: `Welcome back ${user.firstName} ${user.lastName}`,
        auth_token: tokens.authToken,
        refresh_token: tokens.refreshToken,
        user: { ...omit(user, ['password']) },
      };
    } catch (error) {
      // Handle error, e.g., user not found, invalid credentials, etc.
      throw new BadRequestException(
        'Sign in failed',
        error?.message?.toString() || 'Unknown error',
      );
    }
  }

  async refreshToken(dto: RefreshTokenDto) {
    try {
      const { userId, refreshToken } = dto;

      const user = await this.userModel.findById(userId);
      if (!user) throw new NotFoundException('User not found!');

      const tokens = await this.jwtTokenService.verifyToekn(refreshToken);
      if (!tokens) throw new BadRequestException('Invalid refresh token');

      const newTokens = await this.jwtTokenService.generateToken({
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      });
    } catch (error) {
      // Handle error, e.g., invalid refresh token, user not found, etc.
      throw new BadRequestException(
        'Refresh token failed',
        error?.message?.toString() || 'Unknown error',
      );
    }
  }
}
