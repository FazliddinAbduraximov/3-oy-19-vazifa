import { BaseController } from './base.Controller.js';

class UserController extends BaseController {
    constructor() {
        super('users');
    }
}

export default new UserController();