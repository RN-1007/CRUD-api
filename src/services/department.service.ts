import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from '../models/department.model';

@Injectable()
export class DepartmentService {
  constructor(
    @InjectRepository(Department)
    private departmentRepository: Repository<Department>,
  ) { }

  findAll(): Promise<Department[]> {
    return this.departmentRepository.find({ relations: ['employees'] });
  }

  findOne(id: number): Promise<Department | null> {
    return this.departmentRepository.findOne({ where: { id }, relations: ['employees'] });
  }

  create(department: Partial<Department>): Promise<Department> {
    return this.departmentRepository.save(department);
  }

  async update(id: number, department: Partial<Department>): Promise<void> {
    await this.departmentRepository.update(id, department);
  }

  async remove(id: number): Promise<void> {
    await this.departmentRepository.delete(id);
  }
}
