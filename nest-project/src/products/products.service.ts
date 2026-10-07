import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Products } from './entities/products.entitiy.js';

@Injectable()
export class ProductsService {
    private readonly logger = new Logger(ProductsService.name);

    constructor(
        @InjectRepository(Products)
        private readonly productsRepository: Repository<Products>,
    ) {}

    async create(title: string, price: number, description: string) {
        this.logger.log(`Creating product: title="${title}", price=${price}`);

        const product = this.productsRepository.create({
            title,
            price,
            description,
        });

        const savedProduct = await this.productsRepository.save(product);
        this.logger.log(`Created product with id ${savedProduct.id}`);

        return savedProduct;
    }

    async findAll() {
        this.logger.debug('Finding all products');
        const products = await this.productsRepository.find();
        this.logger.log(`Found ${products.length} product(s)`);

        return products;
    }

    async findOne(id: number) {
        this.logger.debug(`Finding product with id ${id}`);
        const product = await this.productsRepository.findOneBy({
            id,
        });

        if (!product) {
            this.logger.warn(`Product with id ${id} was not found`);
        } else {
            this.logger.log(`Found product with id ${id}`);
        }

        return product;
    }

    async update(id: number, data: Partial<Products>) {
        this.logger.log(`Updating product with id ${id}`);
        const result = await this.productsRepository.update(id, data);
        this.logger.debug(`Update affected ${result.affected ?? 0} row(s)`);

        return this.findOne(id);
    }

    async remove(id: number) {
        this.logger.log(`Deleting product with id ${id}`);
        const result = await this.productsRepository.delete(id);
        this.logger.debug(`Delete affected ${result.affected ?? 0} row(s)`);

        return result;
    }
}
