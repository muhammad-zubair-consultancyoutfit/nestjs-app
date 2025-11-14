import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { createUserDto } from 'src/dtos/auth.tdo';
import { User, UserDocument } from 'src/schemas/user.schema';
import { JwtTokenService } from './jwt.service';
import { omit } from 'lodash';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly jwtTokenService: JwtTokenService,
  ) {}

  async createUser(dto: createUserDto) {
    try {
      const existUser = await this.userModel.findOne({
        email: dto.email,
      });
      if (existUser) throw new BadRequestException('User already exist!');

      const user = new this.userModel(dto);
      await user.save();

      const tokens = await this.jwtTokenService.generateToken({
        userId: user._id,
        email: user.email,
      });

      const payload = {
        successMessage: `User created successfully`,
        ...tokens,
        data: {
          user: { ...omit(user.toObject(), 'password') }, // Omit password from the response
        },
      };
      return payload;
    } catch (error) {
      throw new BadRequestException(
        'User creation failed',
        error?.message?.toString() || 'Unknown error',
      );
    }
  }
}
