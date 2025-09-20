
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';


describe('AppController', () => {

  let appController: AppController;
  let appService: AppService;


  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController], 
      providers: [AppService],      
    }).compile();

    appController = app.get<AppController>(AppController);
    appService = app.get<AppService>(AppService);
  });


  describe('getHello', () => {

    it('should return "Hello World!"', () => {

      const expectedResult = 'Hello World!';

      jest.spyOn(appService, 'getHello').mockReturnValue(expectedResult);


      const result = appController.getHello();


      expect(result).toBe(expectedResult);
      expect(appService.getHello).toHaveBeenCalledTimes(1);
    });


    it('should call appService.getHello method', () => {

      const getHelloSpy = jest.spyOn(appService, 'getHello');


      appController.getHello();


      expect(getHelloSpy).toHaveBeenCalledTimes(1);
    });

    it('should return the exact value from service', () => {

      const serviceResult = 'Hello World!';
      jest.spyOn(appService, 'getHello').mockReturnValue(serviceResult);

      const controllerResult = appController.getHello();


      expect(controllerResult).toBe(serviceResult);
    });
  });

  describe('constructor', () => {

    it('should be defined', () => {

      expect(appController).toBeDefined();
    });


    it('should have appService injected', () => {

      expect(appService).toBeDefined();
    });
  });
});