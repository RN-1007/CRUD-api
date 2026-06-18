import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from '../models/employee.model';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
  ) { }

  findAll(): Promise<Employee[]> {
    return this.employeeRepository.find({ relations: ['department'] });
  }

  findOne(id: number): Promise<Employee | null> {
    return this.employeeRepository.findOne({ where: { id }, relations: ['department'] });
  }

  create(employee: Partial<Employee>): Promise<Employee> {
    return this.employeeRepository.save(employee);
  }

  async update(id: number, employee: Partial<Employee>): Promise<void> {
    await this.employeeRepository.update(id, employee);
  }

  async remove(id: number): Promise<void> {
    await this.employeeRepository.delete(id);
  }
}
