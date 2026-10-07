import { IsNumber, IsString, Min, MinLength } from 'class-validator';

export class CreateProductDto {
    // DTO validation runs before this data reaches ProductService.
    @IsString()
    @MinLength(2)
    title: string;

    @IsString()
    @MinLength(5)
    description: string;

    @IsNumber()
    @Min(0)
    price: number;
}