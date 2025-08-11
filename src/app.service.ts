import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! this is my technical assessment for the position of Backend Developer';
  }
}
