import { Inject, Injectable } from '@nestjs/common';
import Redis from "ioredis"
@Injectable()
export class AppService {
  constructor(@Inject('REDIS_CLIENT') private readonly RD:Redis){}

    MakeData=async():Promise<void>=>{
      await this.RD.set("Tanmay_Joshi",'Backend Develoepr')
      console.log("Hey value is setted")
    return;
  }
  GetData=async():Promise<void>=>{
    const values=await this.RD.get('Tanmay_Joshi')  //Hey i am here get the key
    if(!values){
      console.log("hey value is not present")
      return;
    }
    this.ITIme("Tanmay_Joshi")
    console.log(`Value is ${values}`)
  }
  DelData=async():Promise<void>=>{
    const deletedValue=await this.RD.del('Tanmay_Joshi')
    console.log(`Deleted Value is ${deletedValue}`)
  }
  TTL=async():Promise<void>=>{
    await this.RD.set("TTL",12345,'EX',60)
  }
  ITIme=async(Key:string):Promise<void>=>{
    console.log('Hey this function runs')
    await this.RD.expire(Key,60)
  }
}

