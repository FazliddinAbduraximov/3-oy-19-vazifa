import controller from '../controller/country.controller.js';

export class CountryRouter {
    static router(fastify, _options) {
        fastify.post('/', controller.create)
            .get('/', controller.findAll)
            .get('/:id', controller.findById)
            .patch('/:id', controller.update)
            .delete('/:id', controller.remove)
    }
}