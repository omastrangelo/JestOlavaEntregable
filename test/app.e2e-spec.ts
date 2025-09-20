import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest'; 
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module'; 



describe('AppController (e2e)', () => {

  let app: INestApplication<App>;


  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule], 
    }).compile();


    app = moduleFixture.createNestApplication();
    await app.init();
  });


  afterAll(async () => {
    await app.close(); 
  });

  describe('GET /', () => {
    it('should return "Hello World!" with status 200', () => {

      return request(app.getHttpServer()) 
        .get('/')                         
        .expect(200)                     
        .expect('Hello World!');          
    });

    it('should return correct content type', () => {

      return request(app.getHttpServer())
        .get('/')                         
        .expect(200)                      
        .expect('Content-Type', /text\/html/); 
    });

    it('should handle multiple requests', async () => {

      for (let i = 0; i < 3; i++) {
        await request(app.getHttpServer())
          .get('/')                       
          .expect(200)                    
          .expect('Hello World!');        
      }
    });
  });


  describe('Error handling', () => {
    it('should return 404 for non-existent routes', () => {
      return request(app.getHttpServer())
        .get('/bicicleta')             
        .expect(404);                     
    });
    it('should return 404 for POST requests to root', () => {
      return request(app.getHttpServer())
        .post('/')                       
        .expect(404);                    
    });
  });
});