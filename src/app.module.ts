// app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotebooksModule } from './notebooks/notebooks.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'Oct433689',
      database: 'notebooks',
      autoLoadEntities: true,
      synchronize: true,  
      // entities: [__dirname + '/**/*.entity{.ts,.js}'],

  
    }),
    NotebooksModule,

  ],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule {}