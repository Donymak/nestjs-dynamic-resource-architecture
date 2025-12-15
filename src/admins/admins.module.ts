import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CrudModule } from '@app/core/crud/crud.module';
import { Admin } from './entities/admin.entity';
import { adminOptions } from './admin.options';
import { AdminsService } from './admins.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Admin]),
    CrudModule.register({
      options: adminOptions,
      service: AdminsService, // <-- CUSTOM SERVICE INJECTION
    }),
  ],
  providers: [AdminsService], // Ensure it is available for injection if specific usage needed
})
export class AdminsModule {}
