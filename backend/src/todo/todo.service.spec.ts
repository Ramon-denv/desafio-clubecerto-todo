/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { TodoService } from './todo.service';
import { PrismaService } from '../prisma/prisma.service';
import { EventEmitter2 } from '@nestjs/event-emitter';

describe('TodoService', () => {
  let service: TodoService;
  let prisma: PrismaService;
  let emitter: EventEmitter2;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TodoService,
        {
          provide: PrismaService,
          useValue: {
            todo: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
            auditLog: { findMany: jest.fn() },
          },
        },
        {
          provide: EventEmitter2,
          useValue: { emit: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<TodoService>(TodoService);
    prisma = module.get<PrismaService>(PrismaService);
    emitter = module.get<EventEmitter2>(EventEmitter2);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a todo and emit audit event', async () => {
    const mockTodo = { id: '1', title: 'Test Todo', dOne: false };
    (prisma.todo.create as jest.Mock).mockResolvedValue(mockTodo);

    const result = await service.create({ title: 'Test Todo', dOne: false } as any);

    expect(prisma.todo.create).toHaveBeenCalledWith({ data: { title: 'Test Todo', dOne: false } });
    expect(emitter.emit).toHaveBeenCalledWith('todo.audit', {
      action: 'CREATE',
      todoId: mockTodo.id,
      changes: { title: 'Test Todo', dOne: false },
    });
    expect(result).toEqual(mockTodo);
  });

  it('should update a todo and emit audit event', async () => {
    const mockTodo = { id: '1', title: 'Updated Todo', completed: true };
    (prisma.todo.update as jest.Mock).mockResolvedValue(mockTodo);

    const result = await service.update('1', { title: 'Updated Todo', completed: true });

    expect(prisma.todo.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { title: 'Updated Todo', completed: true },
    });
    expect(emitter.emit).toHaveBeenCalledWith('todo.audit', {
      action: 'UPDATE',
      todoId: '1',
      changes: { title: 'Updated Todo', completed: true },
    });
    expect(result).toEqual(mockTodo);
  });

  it('should delete a todo and emit audit event', async () => {
    (prisma.todo.delete as jest.Mock).mockResolvedValue({ id: '1' });

    const result = await service.remove('1');

    expect(prisma.todo.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    expect(emitter.emit).toHaveBeenCalledWith('todo.audit', {
      action: 'DELETE',
      todoId: '1',
    });
    expect(result).toEqual({ deleted: true });
  });

  it('should return all todos', async () => {
    const mockTodos = [{ id: '1', title: 'A' }, { id: '2', title: 'B' }];
    (prisma.todo.findMany as jest.Mock).mockResolvedValue(mockTodos);

    const result = await service.findAll();
    expect(result).toEqual(mockTodos);
  });

  it('should return a single todo', async () => {
    const mockTodo = { id: '1', title: 'A' };
    (prisma.todo.findUnique as jest.Mock).mockResolvedValue(mockTodo);

    const result = await service.findOne('1');
    expect(result).toEqual(mockTodo);
  });

  it('should get audit logs', async () => {
    const logs = [{ id: 'log1', action: 'CREATE', todoId: '1' }];
    (prisma.auditLog.findMany as jest.Mock).mockResolvedValue(logs);

    const result = await service.getAuditLogs('1');
    expect(prisma.auditLog.findMany).toHaveBeenCalledWith({
      where: { todoId: '1' },
      orderBy: { timestamp: 'desc' },
    });
    expect(result).toEqual(logs);
  });
});