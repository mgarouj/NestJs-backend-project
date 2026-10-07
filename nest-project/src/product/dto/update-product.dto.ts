import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto.js';

// Makes every create field optional for PATCH-like partial updates via PUT.
export class UpdateProductDto extends PartialType(CreateProductDto) {}