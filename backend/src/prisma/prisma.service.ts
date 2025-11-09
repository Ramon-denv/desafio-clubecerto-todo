import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  private readonly environment = process.env.NODE_ENV;
  constructor() {
    super({
      log: [
        {
          emit: 'event',
          level: 'query',
        },
      ],
    });
  }
  

  async onModuleInit(): Promise<void> {
    await this.$connect();
    this.$on('query' as never, (event: { query: string; params: string; duration: number }) => {
      if (this.environment == 'dev') {
        console.log(`Query: ${event.query}`);
        console.log(`Params: ${event.params}`);
        console.log(`Duration: ${event.duration}ms`);
      }
    });
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async enableShutdownHooks(app: INestApplication): Promise<void> {
    this.$on('beforeExit' as never, async () => {
      await app.close();
    });
  }
}
