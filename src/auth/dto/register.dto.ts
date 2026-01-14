import { IsNotEmpty, IsEmail, IsString, MinLength, IsEnum } from "class-validator";
import { Role } from "src/generated/prisma/enums.js";
export class RegisterDto {
    @IsEmail()
    email: string

    @IsString()
    @IsNotEmpty()
    name: string

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string

    @IsEnum(Role)
    role: Role
}