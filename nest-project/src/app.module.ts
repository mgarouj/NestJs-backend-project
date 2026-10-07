import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
// import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { ApiKeyMiddleware } from './middleware/api-key.middleware.js';
import { UserController } from './user/user.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module.js';
import { ProductsModule } from './products/products.module.js';

// export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    // ObserveModule.forRoot({
    //   appKey: 'YOUR_APP_KEY',
    //   appSecret: 'YOUR_APP_SECRET',
    //   serviceId: 'nest-project',
    // }),
    UserModule,
    // ProductModule uses the connection created by this TypeOrmModule.forRoot().
    ProductModule,
    // Registers the /products controller and the Products TypeORM repository.
    ProductsModule,
    // Creates one application-wide TypeORM DataSource and connects it to PostgreSQL.
    TypeOrmModule.forRoot({
      // This selects the PostgreSQL driver. The pg package provides that driver.
      type: 'postgres',
      // These values tell TypeORM where the clinic_db database is running.
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'clinic_db',
      // Automatically includes entities registered by feature modules.
      autoLoadEntities: true,
      // Creates/updates tables from entities during development. Use migrations in production.
      synchronize: true, // only in development
      // Kept empty because autoLoadEntities discovers Product through ProductModule.
      entities: [],
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ApiKeyMiddleware).forRoutes(UserController)
  }
}
