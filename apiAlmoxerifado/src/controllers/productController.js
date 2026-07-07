import listProduct from '../modules/products.js'
import modelProduct from '../modules/products.js'

class productController {
    //Toda vez que estiver trabalhando com POO e nao for preciso instanciar OBJ, deve-se criar os metodos  com a palavra chave: "static"

    static async listProduct(req, res){
        try {
            const productList = await modelProduct.listProduct()
                return res.status(200).json({productList})
            
        } catch (error) {
            let message = 'Erro interno no servidor!'
            return res.status(500).json({message})
        }
    }
}

export default {listProduct}