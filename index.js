const express = require('express');
const productRouter = require('./routes/productRoter');
const mongoConnect = require('./DB/connect/connectionIndex');
const app = express()
const port = 3000
app.use(express.json());
mongoConnect()

app.use("/pricelist", productRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})