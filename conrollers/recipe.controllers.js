const Product = require("../DB/models/productModel");
const Recipe = require("../DB/models/recipeModel");

const getALLRecipes = async (req, res) => {
  try {
    const allRecipes = await Recipe.find();
    res.send(allRecipes);
  } catch (err) {
    res.send("error");
  }
};

const newRecipe = async (req, res) => {
  try {
    let sum = 0;
    const ingredientList = req.body.ingredients;
    const pricePerIng = await Promise.all(
      ingredientList.map(async (i) => {
        const a = await Product.findById(i.productId);
        sum += a.pricePerKg * i.productAmountKg;
      })
    );

    const newRecipe = new Recipe({
      name: req.body.name,
      pricePerKg: sum / req.body.yeildKg,
      ingredients: req.body.ingredients,
      yeildKg: req.body.yeildKg,
    });

    // Save the new product to the database
    const savedRecipe = await newRecipe.save();

    // Send a success response
    res.status(201).json(savedRecipe);
  } catch (error) {
    // If something goes wrong, send an error response
    res.status(500).json({ message: error.message });
  }
};

const recipeById = async (req, res) => {
  const { id } = req.params;
  const recipe = await Recipe.findById(id).populate("ingredients.productId");
  console.log(recipe);
  res.send(recipe);
};

const updateRecipe = async (req, res) => {
  const { id } = req.params;
  const newData = req.body;

  await Recipe.updateOne({ _id: id }, { $set: newData });
  const recipe = await Recipe.findById(id);

  console.log(recipe);
  res.send(recipe);
};

const deleteRecipe = async (req, res) => {
  const { id } = req.params;
  await Recipe.deleteOne({ _id: id });
  res.send(`item was deleted`);
};

module.exports = {
  getALLRecipes,
  recipeById,
  newRecipe,
  updateRecipe,
  deleteRecipe,
};
