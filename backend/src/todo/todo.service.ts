import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Prisma } from '@prisma/client';

@Injectable()
export class TodoService {
    constructor(
        private prisma: PrismaService,
        private eventEmitter: EventEmitter2,
    ) { }

    async create(data: Prisma.TodoCreateInput) {
        const todo = await this.prisma.todo.create({ data });

        this.eventEmitter.emit('todo.audit', {
            action: 'CREATE',
            todoId: todo.id,
            changes: data,
        });

        return todo;
    }

    async findAll(params?: { page?: number; limit?: number; search?: string }) {
        const { page = 1, limit = 10, search = '' } = params || {};

        const where: Prisma.TodoWhereInput = search
            ? {
                OR: [
                    { title: { contains: search } },
                    { description: { contains: search } },
                ],
            }
            : {};

        const [data, total] = await Promise.all([
            this.prisma.todo.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.todo.count({ where }),
        ]);

        return {
            data,
            meta: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit),
            },
        };
    }


    findOne(id: string) {
        return this.prisma.todo.findUnique({ where: { id } });
    }

    async update(id: string, data: Prisma.TodoUpdateInput) {
        const todo = await this.prisma.todo.update({ where: { id }, data });

        this.eventEmitter.emit('todo.audit', {
            action: 'UPDATE',
            todoId: id,
            changes: data,
        });

        return todo;
    }

    async remove(id: string) {
        await this.prisma.todo.delete({ where: { id } });

        return { deleted: true };
    }

    getAuditLogs(todoId?: string) {
        return this.prisma.auditLog.findMany({
            where: todoId ? { todoId } : {},
            orderBy: { timestamp: 'desc' },
        });
    }
}