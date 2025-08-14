import conectDb from "../db/index.js";

export class UnversalServise {
    constructor(table) {
        this.table = table;
    }

    async createDb(body) {
        const columns = Object.keys(body).join(',');
        let values = Object.keys(body).map((_,i)=>`$${i+1}`).join(',');
        console.log(values)
        let query = `insert into ${this.table} (${columns}) values (${values}) returning *`;
        const { rows } = await conectDb.query(query, Object.values(body));
        return rows[0];
    }

    async findAllDb(options = 'order by id asc') {
        const { rows } =await conectDb.query(`select * from ${this.table} ${options}`);
        console.log(rows)
        return rows;
    }

    async findByIdDb(id) {
        const { rows } = await conectDb.query(`select * from ${this.table} where id=$1`, [id]);
        return rows[0];
    }

    async findOneDb(filter) {
        const { rows } = await conectDb.query(`select * from ${this.table} where ${filter.column}=$1`, [filter.row]);
        return rows[0];
    }

    async updateDb(id, body) {
        let columns = Object.keys(body);
        let update = "";
        for (let i = 0; i < columns.length; i++) {
            if (i == columns.length - 1) {
                update += `${columns[i]}=$${i + 1} `;
            }
            else {
                update += `${columns[i]}=$${i + 1}, `;
            }
        }
        let query= `update ${this.table} set ${update} where id=$${columns.length+1} returning *`;
        console.log(query)
        const {rows}=await conectDb.query(query,[...Object.values(body),id]);
        console.log(rows)
        return rows[0];
    }

    async deleteDb(id) {
        const {rows}=await conectDb.query(`delete from ${this.table} where id=$1`,[id]);
        return rows[0];
    }

} 