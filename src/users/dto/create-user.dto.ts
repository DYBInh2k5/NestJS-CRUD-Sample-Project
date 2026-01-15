import { IsEmail, IsNotEmpty, IsNumber, IsString, Min, Max } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @IsNotEmpty()
  @IsEmail()
  readonly email: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(150)
  readonly age: number;
}
