import { BaseController } from './base.Controller.js';

class CountryController extends BaseController {
    constructor() {
        super('country');
    }
}

export default new CountryController();