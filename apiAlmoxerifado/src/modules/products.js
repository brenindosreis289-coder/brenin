import connect from '../config/database.js'
async function listProduct(){
    const sql = `
    SELECT * FROM produto
    `;

    const [dados] = await connect.query(sql)
    return dados

}

export default listProduct


