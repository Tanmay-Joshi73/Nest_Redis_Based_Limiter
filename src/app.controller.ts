import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

    //Hey here i am will return some function to run that functions;
    @Get('/Set')
    getIt():void{
      this.appService.MakeData();
    }
    @Get('/Get')
    setIt():void{
      this.appService.GetData();
    } 
    @Get('/Expire')
    EXP():void{
      this.appService.TTL();
    }
  }

