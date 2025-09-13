const Recipe = require("../DB/models/recipeModel")

const getALLRecipes = async (req, res) => {
try{
  const allRecipes = await Recipe.find()
  res.send(allRecipes)
}catch(err)
{res.send('error')}
}
  
const newRecipe = async (req, res) => {
try {
    const newRecipe = new Recipe({
  name: req.body.name,
  pricePerKg: 123456,
  ingredients: req.body.ingredients,
    });

    // Save the new product to the database
    const savedRecipe = await newRecipe.save();

    // Send a success response
    res.status(201).json(savedRecipe);

  } catch (error) {
    // If something goes wrong, send an error response
    res.status(500).json({ message: error.message });
  }
}

// const productById = async (req, res) => {
//   const { id } = req.params;
//   const product = await Product.findById(id);
//   console.log(product);
//   res.send(product);
// };

// const updateProduct = async (req, res) => {
//   const { id } = req.params;
//   const newData = req.body;

//   await Product.updateOne({_id: id}, {$set: newData});
//   const product = await Product.findById(id);

//   console.log(product);
//   res.send(product);
// };

// const deleteProduct = async (req, res) => {
//   const { id } = req.params;
// await Product.deleteOne({_id:id})
//   res.send(`item was deleted`);
// };

module.exports = {
  getALLRecipes,
  // recipeById,
  newRecipe,
  // updateRecipe,
  // deleteRecipe,
};
