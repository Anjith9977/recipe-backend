const express = require('express')
const router = express.Router()
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const userController = require('../controller/testimony')
const recipeController = require('../controller/recipeController')
const usersController = require('../controller/userController')
const testimonyController = require('../controller/testimony')


router.post('/add-feedback',testimonyController.addfeedback)

router.get('/getRecipe',recipeController.getRecipes)

router.post('/registerUser',usersController.registerUserController)

router.post('/loginUser',usersController.loginUserController)

router.get('/view-recipe/:id',jwtMiddleware,recipeController.getARecipeController)

router.get('/related-recipes',jwtMiddleware,recipeController.getReletedRecipeController)

router.post('/saved-recipes/:id',jwtMiddleware,recipeController.savedRecipeController)

router.get('/getSvedRecipe',jwtMiddleware,recipeController.getSavedRecipeController)

router.delete('/delete-savedRecipe/:id',jwtMiddleware,recipeController.deleteRecipeController)

router.post('/downloadRecipe/:id',jwtMiddleware,recipeController.downloadRecipeController)

router.get('/get-download-recipes',jwtMiddleware,recipeController.getDownloadRecipeController)

router.put('/edit-user',jwtMiddleware,usersController.updateUserController)

router.get('/get-all-user',jwtMiddleware,usersController.getAllUserController)

router.get('/get-all-download',jwtMiddleware,recipeController.getAllDownloadRecipeController)

router.get('/get-all-testimony',jwtMiddleware,testimonyController.getAllTestimonyConttroller)

router.get('/update-status/:id',jwtMiddleware,testimonyController.updateStatusController)

router.get('/get-Approved-Status',testimonyController.getApprovedStatusController)




module.exports = router