import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
    @IsString({ message: 'El nombre es obligatorio' })
    @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
    @MaxLength(60, { message: 'El nombre no debe superar 60 caracteres' })
    nombre: string;

    @IsEmail({}, { message: 'Debe proporcionar un email válido' })
    email: string;

    @IsString({ message: 'La contraseña es obligatoria' })
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    @MaxLength(50, { message: 'La contraseña no debe superar 50 caracteres' })
    password: string;
}
