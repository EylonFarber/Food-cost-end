const express = require('express');
const cors = require('cors')
const productRouter = require('./routes/productRoter');
const mongoConnect = require('./DB/connect/connectionIndex');
const recipeRouter = require('./routes/recipeRouter');
const app = express()
const port = 3000
app.use(express.json());
app.use(cors())
mongoConnect()

app.use("/pricelist", productRouter)
app.use("/recipes", recipeRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})