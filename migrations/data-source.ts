
import { Product } from '../src/product/entities/product.entity';
import { DataSource } from "typeorm"
import { dbConfig } from './config/db-config';
import { InitialMigration1754867939670 } from './1754867939670-initial-migration';

export default new DataSource({
    type: 'postgres',
    host: dbConfig.DB_HOST,
    port: dbConfig.DB_PORT,
    username: dbConfig.DB_USERNAME,
    password: dbConfig.DB_PASSWORD,
    database: dbConfig.DB_NAME,
    entities: [
        Product
    ],
    migrations: [
        InitialMigration1754867939670
    ],
    migrationsTableName: "migrations",
})
