import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from './users/user.entity';

export default (): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'secret',
  database: process.env.DB_NAME || 'nest_users_crud',
  entities: [User],
  synchronize: (process.env.TYPEORM_SYNC || 'true') === 'true', // dev only
  logging: false,
});
