const recipes = require("../model/recipemodel")
const savedRecipes =require('../model/saveRecipeModel')
const downloadRecipes = require('../model/downloadRecipe')
const userDownloadRecipes=require('../model/userDownloadRecipe')

exports.getRecipes=async(req,res)=>{
     console.log("inside getRecipes")

     try {

        const result = await recipes.find()
        res.status(200).json(result)
        
     } catch (error) {
        res.status(500).json(error)
     }
}

exports.getARecipeController=async(req,res)=>{
   console.log("inside getARecipeController")

   const {id} = req.params

   try {

      const result = await recipes.findById(id)
      console.log(result)

      res.status(200).json(result)
      
   } catch (error) {
      res.status(500).json(error)
      console.log(error)
   }
}

exports.getReletedRecipeController=async(req,res)=>{
   console.log("inside getReletedRecipeController")

   const cuisine=req.query.cuisine

   try {

      const relatedRecipe=await recipes.find({cuisine})
      res.status(200).json(relatedRecipe)
      
   } catch (error) {
      res.status(500).json(error)
   }
}

exports.savedRecipeController=async(req,res)=>{
   console.log("inside savedRecipeController")
   const {id} = req.params
   const {name,image}=req.body
   const userId = req.userId
   

   try {
      
      const existingRecipe = await savedRecipes.findOne({recipeId:id,userId})
      if(existingRecipe){
         res.status(409).json("Recipe Already in your collection")
      }
      else{
         const newRecipe =new savedRecipes({recipeId:id,name,image,userId})
         await newRecipe.save()
         res.status(200).json(newRecipe)
      }
      
   } catch (error) {
       res.status(500).json(error)
   }
}

exports.getSavedRecipeController=async(req,res)=>{

  console.log("inside getSavedRecipeController")

     
     const userId=req.userId
   console.log(userId);
   
   

   try {

      const RecipeList =await savedRecipes.find({userId})

         res.status(200).json(RecipeList)
      

   } catch (error) {
      res.status(500).json(error)
      console.log(error)
   }



   }

   exports.deleteRecipeController=async(req,res)=>{
      console.log("inside deleteRecipeController")

      const {id} = req.params

      try {

         const deleteRecipe = await savedRecipes.findByIdAndDelete({_id:id})
         console.log(deleteRecipe)
         res.status(200).json("recipe deleted")
         
      } catch (error) {
           res.status(500).json(error)
      }
   }

   exports.downloadRecipeController=async(req,res)=>{
      console.log("inside downloadRecipeController")
      console.log(req.body)
      const {id} = req.params
      const {name,cuisine,image} = req.body
      const userId = req.userId
      try {

         const existingUserDownload = await userDownloadRecipes.findOne({recipeId:id,userId})
         const existingDownload = await downloadRecipes.findOne({recipeId:id})
         
         if(!existingUserDownload){
            const newUserDownload =new userDownloadRecipes({recipeId:id,recipeName:name,recipeImage:image,userId})
            await newUserDownload.save()
         }

         if(existingDownload){
            existingDownload.count++
            await existingDownload.save()
            res.status(200).json(existingDownload)
         }
         else{
            const newDownload =new downloadRecipes({recipeId:id,recipeName:name,recipeCuisine:cuisine,count:1})
            await newDownload.save()
            console.log(newDownload)
            res.status(200).json(newDownload)
         }
         
      } catch (error) {
          res.status(500).json(error)
      }
   }

exports.getDownloadRecipeController=async(req,res)=>{
     console.log("inside getDownloadRecipeController")
   const userId = req.userId
   try {

      const downList = await userDownloadRecipes.find({userId})
      console.log(downList);
      
      res.status(200).json(downList)
      
   } catch (error) {
      res.status(500).json(error)
   }
}

exports.getAllDownloadRecipeController=async(req,res)=>{
     console.log("inside getAllDownloadRecipeController")
   
   try {

      const downList = await downloadRecipes.find()
      
      res.status(200).json(downList)
      
   } catch (error) {
      res.status(500).json(error)
   }
}

