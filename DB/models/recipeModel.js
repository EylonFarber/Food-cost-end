const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  pricePerKg: {
    type: Number,
    required: true,
  },
  ingredients: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      productAmountKg: { type: Number, required: true },
    }
  ],
  yeildKg: {type:Number, required: true}

});

// another option
//   ingredients: 
//     {
//       productId: { type: Schema.Types.ObjectId, ref: Product },
//       productAmountKg: { type: Number, required: true },
//     }
  


// [{lemonjuice,1},{sugar,1}]

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;
