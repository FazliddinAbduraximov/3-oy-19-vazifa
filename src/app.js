import Fastify from "fastify";
import { UserRouter } from "./routes/user.route.js";
import { CityRouter } from "./routes/city.route.js";
import { CountryRouter } from "./routes/country.route.js";


const fastify=Fastify({
    logger:false    // log yozishi iuchun logger:false
})

fastify.register(UserRouter.router,{prefix:'/users'});
fastify.register(CityRouter.router,{prefix:'/city'});
fastify.register(CountryRouter.router,{prefix:'/country'});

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