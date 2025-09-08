const Product = require("../DB/models/productModel");



const getALLProducts = async (req, res) => {
try{
  const pricelist = await Product.find()
  res.send(pricelist)
}catch(err)
{res.send('error')}
}
  
const newProduct = async (req, res) => {
try {
    // req.body would contain your example JSON:
    // {"name": "Sam", "email": "e@e.com", ...}
    
    // Create a new product instance using the product model
    const newProduct = new Product({
name: req.body.name,
  price: req.body.price,
  deliveryUnit: req.body.deliveryUnit,
  pricePerUnit: req.body.pricePerUnit,
  pricePerKg: req.body.pricePerKg,
  supplierId: req.body.supplierId,
  categoryId: req.body.categoryId,
    });

    // Save the new product to the database
    const savedProduct = await newProduct.save();

    // Send a success response
    res.status(201).json(savedProduct);

  } catch (error) {
    // If something goes wrong, send an error response
    res.status(500).json({ message: error.message });
  }
}
// I am here
const productById = async (req, res) => {
  const { id } = req.params;
  const product = pricelist[id];
  console.log(product);
  res.send(product);
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const newData = req.body;
  const productToUpdate = pricelist[Number(id)];
  const upDatedProduct = { ...productToUpdate, ...newData };

  pricelist[Number(id)] = upDatedProduct;

  console.log(pricelist);
  res.send(upDatedProduct);
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const productToDelete = pricelist[Number(id)];

  res.send(productToDelete);
};

module.exports = {
  getALLProducts,
  productById,
  newProduct,
  updateProduct,
  deleteProduct,
};
