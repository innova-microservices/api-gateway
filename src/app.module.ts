import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module.js';
import { NatsModule } from './transports/nats/nats.module.js';

@Module({
    imports: [ProductsModule, NatsModule],
})
export class AppModule { }
