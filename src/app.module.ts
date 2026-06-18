import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { DepartmentModule } from './modules/department.module';
import { EmployeeModule } from './modules/employee.module';
import { Department } from './models/department.model';
import { Employee } from './models/employee.model';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [Department, Employee],
      synchronize: true,
    }),
    AuthModule,
    DepartmentModule,
    EmployeeModule,
  ],
})
export class AppModule { }
