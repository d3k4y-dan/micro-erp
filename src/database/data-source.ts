import 'reflect-metadata';

import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

export default new DataSource({
  type: 'postgres',

  host: process.env.DATABASE_HOST,

  port: Number(process.env.DATABASE_PORT),

  username: process.env.DATABASE_USER,

  password: process.env.DATABASE_PASSWORD,

  database: process.env.DATABASE_NAME,

  synchronize: false,

  logging: false,

  entities: ['src/**/*.entity.ts'],

  migrations: ['src/database/migrations/*.ts'],
});
