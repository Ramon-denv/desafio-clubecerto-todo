/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';

describe('TodoController', () => {
  let controller: TodoController;
  let service: TodoService;

  const mockTodo = {
    id: '1',
    title: 'Test Task',
    completed: false,
    createdAt: new Date(),
  };

  const mockTodoService = {
    create: jest.fn().mockResolvedValue(mockTodo),
    findAll: jest.fn().mockResolvedValue([mockTodo]),
    findOne: jest.fn().mockResolvedValue(mockTodo),
    update: jest.fn().mockResolvedValue({ ...mockTodo, title: 'Updated Task' }),
    remove: jest.fn().mockResolvedValue({ deleted: true }),
    getAuditLogs: jest.fn().mockResolvedValue([
      { id: 'a1', action: 'CREATE', todoId: '1', timestamp: new Date() },
    ]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoController],
      providers: [
        {
          provide: TodoService,
          useValue: mockTodoService,
        },
      ],
    }).compile();

    controller = module.get<TodoController>(TodoController);
    service = module.get<TodoService>(TodoService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a todo', async () => {
    const result = await controller.create({ title: 'Test Task' });
    expect(result).toEqual(mockTodo);
    expect(service.create).toHaveBeenCalledWith({ title: 'Test Task' });
  });

  it('should return all todos', async () => {
    const result = await controller.findAll();
    expect(result).toEqual([mockTodo]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should return one todo by id', async () => {
    const result = await controller.findOne('1');
    expect(result).toEqual(mockTodo);
    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('should update a todo', async () => {
    const result = await controller.update('1', { title: 'Updated Task' });
    expect(result).toEqual({ ...mockTodo, title: 'Updated Task' });
    expect(service.update).toHaveBeenCalledWith('1', { title: 'Updated Task' });
  });

  it('should delete a todo', async () => {
    const result = await controller.remove('1');
    expect(result).toEqual({ deleted: true });
    expect(service.remove).toHaveBeenCalledWith('1');
  });

  it('should return audit logs', async () => {
    const result = await controller.getAuditLogs('1');
    expect(result).toEqual([
      { id: 'a1', action: 'CREATE', todoId: '1', timestamp: expect.any(Date) },
    ]);
    expect(service.getAuditLogs).toHaveBeenCalledWith('1');
  });
});
