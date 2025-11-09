import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OnEvent } from '@nestjs/event-emitter';

export interface TodoAuditEvent {
    action: string;
    todoId: string;
    changes: Record<string, any>;
}

@Injectable()
export class AuditService {
    constructor(private prisma: PrismaService) { }

    @OnEvent('todo.audit')
    async handleTodoAudit(payload: TodoAuditEvent) {
        await this.prisma.auditLog.create({
            data: {
                action: payload.action,
                todoId: payload.todoId,
                changes: payload.changes,
            },
        });
    }
}
