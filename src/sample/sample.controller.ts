import { Controller } from '@nestjs/common';
import { Get } from '@nestjs/common';
@Controller('sample')
export class SampleController {
    @Get()
    Show():string{
        return "hello world";
    }
}
