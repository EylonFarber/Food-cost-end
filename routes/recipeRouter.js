const { Router } = require("express");
const { getALLRecipes, recipeById, updateRecipe, newRecipe, deleteRecipe } = require("../conrollers/recipe.controllers");
const recipeRouter = Router()

// pricelist endpoints:
recipeRouter.get('/', getALLRecipes)
recipeRouter.post('/', newRecipe)
// recipeRouter.get('/:id', recipeById)
// recipeRouter.put('/:id', updateRecipe)
// recipeRouter.delete('/:id', deleteRecipe)

module.exports = recipeRouter