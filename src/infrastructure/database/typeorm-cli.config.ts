import { typeOrmConfig } from '../database/config/type-orm.config';
import { DataSource, DataSourceOptions } from 'typeorm';

export default new DataSource(typeOrmConfig as DataSourceOptions); 