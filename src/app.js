import Fastify from "fastify";
import unversalRouters from "./routes/unversal.route.js";

const fastify=Fastify({
    logger:false    // log yozishi iuchun logger:false
})

fastify.register(unversalRouters);

export class Application{
    static async start() {
    try {
        await fastify.listen({port:3000});
        console.log('server running on port',3000);
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
}
}