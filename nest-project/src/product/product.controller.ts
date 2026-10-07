import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductService } from './product.service.js';

@Controller('products')
export class ProductController {
    // The controller does not query the database directly; the service owns persistence.
    constructor(private readonly productService: ProductService) {}

    @Get()
    findAll() {
        // GET /products asks the service for all rows.
        return this.productService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        // ParseIntPipe converts the URL string into a number before the service call.
        return this.productService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateProductDto) {
        // ValidationPipe validates dto, then the service creates and saves the entity.
        return this.productService.create(dto);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
        // Partial DTO fields are merged into the existing database row.
        return this.productService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        // The service loads the row and then removes it through TypeORM.
        return this.productService.remove(id);
    }
}