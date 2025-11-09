import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { TodoService } from './todo.service';
import { Prisma } from '@prisma/client';

@ApiTags('Todos')
@Controller('todos')
export class TodoController {
    constructor(private readonly todoService: TodoService) { }

    @Post()
    @ApiOperation({ summary: 'Cria uma nova tarefa (Todo)' })
    @ApiBody({
        description: 'Dados para criação da tarefa',
        schema: {
            type: 'object',
            properties: {
                title: { type: 'string', example: 'Comprar leite' },
                description: { type: 'string', example: 'Ir ao mercado e comprar 2 litros de leite' },
                completed: { type: 'boolean', example: false },
            },
            required: ['title'],
        },
    })
    @ApiResponse({ status: 201, description: 'Tarefa criada com sucesso' })
    @ApiResponse({ status: 400, description: 'Dados inválidos' })
    create(@Body() data: Prisma.TodoCreateInput) {
        return this.todoService.create(data);
    }


    @Get()
    @ApiOperation({
        summary: 'Lista todas as tarefas (paginação e busca)',
        description: `
Retorna uma lista de tarefas com suporte a:
- **Paginação** (parâmetros \`page\` e \`limit\`)
- **Busca textual** (parâmetro \`search\`, que procura em título e descrição)
`,
    })
    @ApiQuery({
        name: 'page',
        required: false,
        type: Number,
        example: 1,
        description: 'Número da página (default: 1)',
    })
    @ApiQuery({
        name: 'limit',
        required: false,
        type: Number,
        example: 10,
        description: 'Quantidade de registros por página (default: 10)',
    })
    @ApiQuery({
        name: 'search',
        required: false,
        type: String,
        example: 'mercado',
        description: 'Texto a ser buscado no título e descrição da tarefa',
    })
    @ApiResponse({
        status: 200,
        description: 'Lista de tarefas retornada com sucesso',
        schema: {
            type: 'object',
            properties: {
                data: {
                    type: 'array',
                    items: {
                        type: 'object',
                        properties: {
                            id: { type: 'string', example: 'a1b2c3d4' },
                            title: { type: 'string', example: 'Comprar pão' },
                            description: {
                                type: 'string',
                                example: 'Ir à padaria e comprar pão francês',
                            },
                            completed: { type: 'boolean', example: false },
                            createdAt: {
                                type: 'string',
                                format: 'date-time',
                                example: '2025-11-08T10:00:00.000Z',
                            },
                            updatedAt: {
                                type: 'string',
                                format: 'date-time',
                                example: '2025-11-08T11:00:00.000Z',
                            },
                        },
                    },
                },
                meta: {
                    type: 'object',
                    properties: {
                        total: { type: 'number', example: 32 },
                        page: { type: 'number', example: 1 },
                        limit: { type: 'number', example: 10 },
                        totalPages: { type: 'number', example: 4 },
                    },
                },
            },
        },
    })
    findAll(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Query('search') search?: string,
    ) {
        return this.todoService.findAll({
            page: page ? Number(page) : 1,
            limit: limit ? Number(limit) : 10,
            search,
        });
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtém uma tarefa pelo ID' })
    @ApiParam({ name: 'id', description: 'ID da tarefa', example: '7a9f4f3b-21dc-42f4-a5b3-70de84b9b8a2' })
    @ApiResponse({ status: 200, description: 'Tarefa encontrada com sucesso' })
    @ApiResponse({ status: 404, description: 'Tarefa não encontrada' })
    findOne(@Param('id') id: string) {
        return this.todoService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Atualiza uma tarefa existente' })
    @ApiParam({ name: 'id', description: 'ID da tarefa', example: '7a9f4f3b-21dc-42f4-a5b3-70de84b9b8a2' })
    @ApiBody({
        description: 'Campos a serem atualizados',
        schema: {
            type: 'object',
            properties: {
                title: { type: 'string', example: 'Comprar pão' },
                description: { type: 'string', example: 'Ir à padaria' },
                completed: { type: 'boolean', example: true },
            },
        },
    })
    @ApiResponse({ status: 200, description: 'Tarefa atualizada com sucesso' })
    @ApiResponse({ status: 404, description: 'Tarefa não encontrada' })
    update(@Param('id') id: string, @Body() data: Prisma.TodoUpdateInput) {
        return this.todoService.update(id, data);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remove uma tarefa pelo ID' })
    @ApiParam({ name: 'id', description: 'ID da tarefa', example: '7a9f4f3b-21dc-42f4-a5b3-70de84b9b8a2' })
    @ApiResponse({ status: 200, description: 'Tarefa removida com sucesso' })
    @ApiResponse({ status: 404, description: 'Tarefa não encontrada' })
    remove(@Param('id') id: string) {
        return this.todoService.remove(id);
    }

    @Get(':id/audit')
    @ApiOperation({ summary: 'Lista os registros de auditoria de uma tarefa' })
    @ApiParam({ name: 'id', description: 'ID da tarefa', example: '7a9f4f3b-21dc-42f4-a5b3-70de84b9b8a2' })
    @ApiResponse({
        status: 200,
        description: 'Lista de auditorias retornada com sucesso',
        schema: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    id: { type: 'string' },
                    action: { type: 'string', example: 'UPDATE' },
                    timestamp: { type: 'string', format: 'date-time' },
                    changes: { type: 'object', example: { completed: true } },
                },
            },
        },
    })
    getAuditLogs(@Param('id') id: string) {
        return this.todoService.getAuditLogs(id);
    }
}