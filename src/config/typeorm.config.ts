import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { join } from 'path';
import { User } from '../users/entities/user.entity';
import { Service } from '../services/entities/service.entity';
import { Booking } from '../bookings/entities/booking.entity';

config(); // load .env

const isPostgres = process.env.DB_TYPE === 'postgres';

// Resolves to src/migrations/*.ts when run via ts-node (CLI) and
// dist/migrations/*.js when run from the compiled build (runtime).
const migrationsGlob = join(__dirname, '..', 'migrations', '*.{ts,js}');

export const dataSourceOptions: DataSourceOptions = isPostgres
  ? {
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'booking_platform',
      entities: [User, Service, Booking],
      migrations: [migrationsGlob],
      synchronize: false,
    }
  : {
      type: 'sqlite',
      database: process.env.SQLITE_PATH || 'db.sqlite',
      entities: [User, Service, Booking],
      migrations: [migrationsGlob],
      synchronize: false,
    };

// Used by the NestJS app (via TypeOrmModule.forRootAsync)
export default dataSourceOptions;

// Used by the TypeORM CLI for migration:generate / migration:run
export const AppDataSource = new DataSource(dataSourceOptions);
