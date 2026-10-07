import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from '../user/dto/product.entity.js';
import { ProductController } from './product.controller.js';
import { ProductService } from './product.service.js';

@Module({
    // forFeature creates the Product repository provider for this module.
    imports: [TypeOrmModule.forFeature([Product])],
    // The controller translates HTTP requests into service calls.
    controllers: [ProductController],
    // Nest can inject ProductService into ProductController.
    providers: [ProductService],
})
export class ProductModule {}