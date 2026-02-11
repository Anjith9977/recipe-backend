const mongoose = require('mongoose')

const downloadRecipeSchema = new mongoose.Schema({
    
    recipeId:{
        type:String,
        required:true
    },
    recipeName:{
        type:String,
        required:true
    },
    recipeCuisine:{
        type:String,
        required:true
    },
    count:{
        type:Number,
        required:true
    }

})

const downloadRecipes = mongoose.model("downloadRecipes",downloadRecipeSchema)
module.exports =  downloadRecipes