import { Test, TestingModule } from '@nestjs/testing';
import { AuditService, TodoAuditEvent } from './audit.service';
import { PrismaService } from '../prisma/prisma.service';
import { EventEmitter2, EventEmitterModule } from '@nestjs/event-emitter';

describe('AuditService', () => {
  let service: AuditService;
  let prisma: PrismaService;
  let emitter: EventEmitter2;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [EventEmitterModule.forRoot()],
      providers: [
        AuditService,
        {
          provide: PrismaService,
          useValue: { auditLog: { create: jest.fn() } },
        },
      ],
    }).compile();

    service = module.get<AuditService>(AuditService);
    prisma = module.get<PrismaService>(PrismaService);
    emitter = module.get<EventEmitter2>(EventEmitter2);

    await module.init();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create audit log when event is handled', async () => {
    const event: TodoAuditEvent = {
      action: 'CREATE',
      todoId: '123',
      changes: { title: 'Teste' },
    };

    await service.handleTodoAudit(event);

    expect(prisma.auditLog.create).toHaveBeenCalledTimes(1);
    expect(prisma.auditLog.create).toHaveBeenCalledWith({
      data: {
        action: 'CREATE',
        todoId: '123',
        changes: { title: 'Teste' },
      },
    });
  });

  it('should react to todo.audit event', async () => {

    emitter.emit('todo.audit', {
      action: 'DELETE',
      todoId: 'abc',
      changes: {},
    });

    await new Promise((res) => setTimeout(res, 50));

    expect(prisma.auditLog.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        action: 'DELETE',
        todoId: 'abc',
      }),
    });
  });
});
