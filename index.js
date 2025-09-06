const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

const pricelist = [{id:1, name:"tomato", price:2, deliveryUnit:"kg", pricePerUnit:2, pricePerKg: 2, supplierIdFK:1, CategoryIDFK:1},{id:2, name:"onion", price:2, deliveryUnit:"kg", pricePerUnit:2, pricePerKg: 2, supplierIdFK:1, CategoryIDFK:1}]

// pricelist endpoints:
app.get('/pricelist', (req, res) => {
  res.send(pricelist)
})

app.get('/pricelist/:id', async (req, res) => {
  const { id } = req.params;
const product = pricelist[id]
console.log(product);
res.send(product)

})

app.post('/pricelist', (req, res) => {
  const {id, name, price, deliveryUnit, pricePerUnit, pricePerKg, supplierIdFK, CategoryIDFK} = req.body
  const newProduct =  {id, name, price, deliveryUnit, pricePerUnit, pricePerKg, supplierIdFK, CategoryIDFK}
  pricelist.push(newProduct)
  res.send(newProduct)
})

app.put('/pricelist/:id', (req, res) => {
  const {id} = req.params
  const newData = req.body
  const productToUpdate = pricelist[Number(id)]
  const upDatedProduct = {...productToUpdate,...newData}

  pricelist[Number(id)]=upDatedProduct

  console.log(pricelist);
  res.send(upDatedProduct)
})

app.delete('/pricelist/:id', (req, res) => {
    const {id} = req.params
  const productToDelete = pricelist[Number(id)]

  res.send(productToDelete)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})