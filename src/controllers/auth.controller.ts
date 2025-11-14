import { Body, Controller, Post, Put } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { createUserDto, RefreshTokenDto, SignInDto } from 'src/dtos/auth.tdo';
import { AuthService } from 'src/services/auth.service';
import { UserService } from 'src/services/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}

  @Post('signup')
  @ApiOperation({
    summary: 'Create a new user',
    description: 'Registers a new user in the system',
  })
  createUser(@Body() dto: createUserDto) {
    return this.userService.createUser(dto);
  }

  @Put('signin')
  @ApiOperation({
    summary: 'Sign in an existing user',
    description: 'Authenticates a user and returns a JWT token',
  })
  signIn(@Body() dto: SignInDto) {
    return this.authService.signIn(dto);
  }

  @Put('refresh-token')
  @ApiOperation({
    summary: 'Refresh JWT token',
    description: 'Generates a new JWT token using the refresh token',
  })
  refreshToken(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto);
  }
}
