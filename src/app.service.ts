import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateServerDto } from './servers/dto/create-server.dto';


@Injectable()
export class AppService {
  constructor(private prisma:PrismaService){}

  async createServer(data: CreateServerDto) {
    return this.prisma.server.create({
      data,
    });
  }

  getHello(): string {
    return 'Hello World!';
  }
}
