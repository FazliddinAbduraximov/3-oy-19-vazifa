import { Pool } from "pg";


const conectDb=new Pool({
    connectionString:'postgres://fazliddin:1234@localhost:5432/fastify'
})

export default conectDb;