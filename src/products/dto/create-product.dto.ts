import {
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsPositive,
    IsString,
    MaxLength,
    Min,
} from 'class-validator';

export class CreateProductDto {
    @IsString({ message: 'El campo "name" debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El campo "name" es obligatorio.' })
    @MaxLength(200, {
        message: 'El campo "name" no puede superar los 200 caracteres.',
    })
    name: string;

    @IsOptional()
    @IsString({ message: 'El campo "slug" debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El campo "slug" no puede estar vacío.' })
    @MaxLength(200, {
        message: 'El campo "slug" no puede superar los 200 caracteres.',
    })
    slug?: string;

    @IsString({ message: 'El campo "summary" debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El campo "summary" es obligatorio.' })
    @MaxLength(500, {
        message: 'El campo "summary" no puede superar los 500 caracteres.',
    })
    summary: string;

    @IsString({
        message: 'El campo "description" debe ser una cadena de texto.',
    })
    @IsNotEmpty({ message: 'El campo "description" es obligatorio.' })
    @MaxLength(5000, {
        message: 'El campo "description" no puede superar los 5000 caracteres.',
    })
    description: string;

    @IsInt({ message: 'El campo "stock" debe ser un número entero.' })
    @Min(0, { message: 'El campo "stock" no puede ser negativo.' })
    stock: number;

    @IsNumber({}, { message: 'El campo "price" debe ser un número.' })
    @IsPositive({
        message: 'El campo "price" debe ser un número mayor que 0.',
    })
    price: number;

    @IsString({
        message: 'El campo "createdByUserId" debe ser una cadena de texto.',
    })
    @IsNotEmpty({ message: 'El campo "createdByUserId" es obligatorio.' })
    @MaxLength(100, {
        message: 'El campo "createdByUserId" no puede superar los 100 caracteres.',
    })
    createdByUserId: string;

    @IsString({
        message: 'El campo "createdByUserName" debe ser una cadena de texto.',
    })
    @IsNotEmpty({ message: 'El campo "createdByUserName" es obligatorio.' })
    @MaxLength(100, {
        message:
            'El campo "createdByUserName" no puede superar los 100 caracteres.',
    })
    createdByUserName: string;
}
