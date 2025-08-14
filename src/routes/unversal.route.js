import { UnversalServise } from "../service/unversal.service.js";

export default async function unversalRouters(fastify,empoint){
    fastify.post('/:table',async (request,reply)=>{
        const service= new UnversalServise(request.params.table);
        const result=await service.createDb(request.body);
        reply.code(201).send(result);
    });

    fastify.get("/:table", async (request,reply)=>{
        const service= new UnversalServise(request.params.table);
        const result=await service.findAllDb();
        reply.code(200).send(result);
    });

    fastify.get('/:table/:id', async (request, reply)=>{
        const service= new UnversalServise(request.params.table);
        const result=await service.findByIdDb(request.params.id);
        reply.code(200).send(result);
    });

    fastify.patch('/:table/:id', async (request, reply)=>{
        const service=new UnversalServise(request.params.table);
        const result=await service.updateDb(request.params.id,request.body);
        reply.code(200).send(result);
    });

    fastify.delete('/:table/:id', async (request, reply)=>{
        const service=new UnversalServise(request.params.table);
        const result=await service.deleteDb(request.params.id);
        reply.code(200).send({})
    });
}