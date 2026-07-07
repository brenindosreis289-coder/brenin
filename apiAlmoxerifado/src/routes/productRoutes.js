import express from 'express'
import productController from '../controllers/productController'
const routesProduct = express.Routes()

routesProduct.get('/produtos', productController.listProduct)

export default routesProduct;