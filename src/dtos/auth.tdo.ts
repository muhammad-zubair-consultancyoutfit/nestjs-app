import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class createUserDto {
  @ApiProperty({ example: 'John', description: 'First name of the user' })
  @IsNotEmpty({ message: 'First name is required!' })
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
  @IsNotEmpty({ message: 'Last name is required!' })
  lastName: string;

  @ApiProperty({
    example: 'john_doe@yopmail.com',
    description: 'A valid email address',
  })
  @IsEmail({}, { message: 'Not a valid email' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @ApiProperty({
    example: 'Password@123',
    description: 'Password must be at least 6 characters long',
  })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password too short - should be 6 chars minimum' })
  password: string;

  @ApiProperty({
    example: 'stringPassword123',
    description: 'Password confirmation (must match password)',
  })
  @IsNotEmpty({ message: 'passwordConfirmation is required' })
  confirmPassword: string;

  @ApiProperty({
    example: '+1234567890',
    description: 'Phone number of the user',
  })
  @IsNotEmpty({ message: 'Phone is required' })
  phone: string;

  @ApiProperty({
    example: '1990-01-01',
    description: 'Date of birth in YYYY-MM-DD format',
  })
  @IsNotEmpty({ message: 'Date of birth (dob) is required' })
  dob: string;
}

export class SignInDto {
  @ApiProperty({
    example: 'john_doe@yopmail.com',
    description: 'A valid email address',
  })
  @IsEmail({}, { message: 'Not a valid email' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @ApiProperty({
    example: 'Password@123',
    description: 'Password must be at least 6 characters long',
  })
  @IsNotEmpty({ message: 'Password is required' })
  password: string;
}

export class RefreshTokenDto {
  @ApiProperty({
    example: 'your-refresh-token',
    description: 'The refresh token to be used for generating a new JWT token',
  })
  @IsNotEmpty({ message: 'Refresh token is required' })
  refreshToken: string;
  @ApiProperty({
    example: 'user-id',
    description: 'The ID of the user associated with the token',
  })
  @IsNotEmpty({ message: 'User ID is required' })
  userId: string;
}
