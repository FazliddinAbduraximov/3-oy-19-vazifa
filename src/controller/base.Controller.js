import { DBService } from '../service/unversal.service.js';

export class BaseController extends DBService {
    constructor(table) {
        super(table);
    }

    create = async (request, reply) => {
        const data = await this.createDb(request.body);
        return reply.code(201).send({
            statusCode: 201,
            message: 'success',
            data
        });
    }

    findAll = async (_, reply) => {
        const data = await this.findAllDb();
        return reply.code(200).send({
            statusCode: 200,
            message: 'success',
            data
        });
    }

    findById = async (request, reply) => {
        const data = await this.findByIdDb(request.params.id);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: 'not found'
                }
            });
        }
        return reply.code(200).send({
            statusCode: 200,
            message: 'success',
            data
        });
    }

    update = async (request, reply) => {
        const data = await this.updateDb(request.params.id, request.body);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: 'not found'
                }
            });
        }
        return reply.code(200).send({
            statusCode: 200,
            message: 'success',
            data
        });
    }

    remove = async (request, reply) => {
        const data = await this.removeDb(request.params.id);
        if (!data) {
            return reply.code(404).send({
                error: {
                    message: 'not found'
                }
            });
        }
        return reply.code(200).send({
            data: {}
        });
    }
}