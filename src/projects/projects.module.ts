import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CrudModule } from '@app/core/crud/crud.module';
import { Project } from './entities/project.entity';
import { projectOptions } from './projects.options';
import { ProjectsService } from './projects.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Project]),
    CrudModule.register({
      options: projectOptions,
      service: ProjectsService,
    }),
  ],
  providers: [ProjectsService],
})
export class ProjectsModule {}  
