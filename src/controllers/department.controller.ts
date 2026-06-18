import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { DepartmentService } from '../services/department.service';
import { Department } from '../models/department.model';

@Controller('departments')
export class DepartmentController {
  constructor(private readonly departmentService: DepartmentService) { }

  @Get()
  findAll() {
    return this.departmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.departmentService.findOne(+id);
  }

  @Post()
  create(@Body() department: Partial<Department>) {
    return this.departmentService.create(department);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() department: Partial<Department>) {
    return this.departmentService.update(+id, department);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.departmentService.remove(+id);
  }
}
