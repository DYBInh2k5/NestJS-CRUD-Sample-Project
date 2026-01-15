import { IsEmail, IsOptional, IsNumber, IsString, Min, Max } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  readonly name?: string;

  @IsOptional()
  @IsEmail()
  readonly email?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(150)
  readonly age?: number;
}
