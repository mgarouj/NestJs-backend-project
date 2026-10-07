import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto.js';
import { Product } from '../user/dto/product.entity.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Injectable()
export class ProductService {
    constructor(
        // Nest resolves this token to a Repository<Product> connected to PostgreSQL.
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) {}

    findAll(): Promise<Product[]> {
        // find() generates a SELECT query and returns every product.
        return this.productRepository.find({ order: { id: 'ASC' } });
    }

    async findOne(id: number): Promise<Product> {
        // findOneBy() generates a SELECT query with a WHERE id = ... condition.
        const product = await this.productRepository.findOneBy({ id });

        if (!product) {
            throw new NotFoundException(`Product with id ${id} not found`);
        }

        return product;
    }

    create(dto: CreateProductDto): Promise<Product> {
        // create() only builds an entity object; it does not touch the database yet.
        const product = this.productRepository.create(dto);
        // save() inserts this new entity and returns it with its generated id and timestamps.
        return this.productRepository.save(product);
    }

    async update(id: number, dto: UpdateProductDto): Promise<Product> {
        // Load first so an update for a missing id produces a 404.
        const product = await this.findOne(id);
        Object.assign(product, dto);
        // save() detects that this entity already has an id and performs an UPDATE.
        return this.productRepository.save(product);
    }

    async remove(id: number): Promise<Product> {
        const product = await this.findOne(id);
        // remove() deletes the loaded row from the database.
        await this.productRepository.remove(product);
        return product;
    }
}