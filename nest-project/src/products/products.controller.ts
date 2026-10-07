import { Controller, Body, Delete, Get, Logger, Param, Patch, Post } from '@nestjs/common';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
    private readonly logger = new Logger(ProductsController.name);

    constructor(private readonly productsService: ProductsService){}

    @Post()
    Create(@Body() body: any){
        this.logger.log('POST /products');
        return this.productsService.create(body.title, body.price, body.description);
    }

    @Get()
    findAll(){
        this.logger.log('GET /products');
        return this.productsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        this.logger.log(`GET /products/${id}`);
        return this.productsService.findOne(Number(id));
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() body: any){
        this.logger.log(`PATCH /products/${id}`);
        return this.productsService.update(Number(id), body);
    }

    @Delete(':id')
    delete(@Param('id') id: string){
        this.logger.log(`DELETE /products/${id}`);
        return this.productsService.remove(Number(id));
    }
}
