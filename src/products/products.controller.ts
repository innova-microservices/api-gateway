import { Body, Controller, Delete, Get, Inject, Param, Patch, Post } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ClientProxy } from '@nestjs/microservices';
import { NATS_SERVICE } from '../config/transports.js';

@Controller('products')
export class ProductsController {

    constructor(
        @Inject(NATS_SERVICE) private readonly client: ClientProxy,
    ){}

    @Post()
    create(@Body() createProductDto: CreateProductDto) {
        return this.client.send('products.create', createProductDto)
    }

    @Get()
    findAll() {
        return this.client.send('products.findAll', {})
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.client.send('products.findOne', id)
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
        return this.client.send("products.update", { id, updateProductDto })
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.client.send('products.remove', id)
    }

}
