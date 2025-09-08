const { Router } = require("express");
const { getALLProducts, productById, updateProduct, newProduct, deleteProduct } = require("../conrollers/pruduct.controllers");
const productRouter = Router()

// pricelist endpoints:
productRouter.get('/', getALLProducts)
productRouter.get('/:id', productById)
productRouter.post('/', newProduct)
productRouter.put('/:id', updateProduct)
productRouter.delete('/:id', deleteProduct)

module.exports = productRouter