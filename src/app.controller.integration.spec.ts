import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from '../src/app.controller';
import { AppService } from '../src/app.service';


describe('AppController (integration)', () => {
  let appController: AppController;


  beforeAll(async () => {

    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AppController], 
      providers: [AppService],     
    }).compile();


    appController = moduleRef.get<AppController>(AppController);
  });
  it('should return "Hello World!" from the service', () => {
    const result = appController.getHello();
    

    expect(result).toBe('Hello World!');
  });
});