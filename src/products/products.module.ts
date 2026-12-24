import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { NatsModule } from '../transports/nats/nats.module.js';

@Module({
    controllers: [ProductsController],
    imports: [NatsModule],
})
export class ProductsModule { }
