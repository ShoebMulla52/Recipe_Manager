package com.practise.recipe_manager.service;

import com.practise.recipe_manager.entity.Recipe;
import com.practise.recipe_manager.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecipeService {

    private final RecipeRepository recipeRepository;

    public RecipeService(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;

    }
     // create the recipe
    public Recipe createdRecipe(Recipe recipe){
        return recipeRepository.save(recipe);
    }

    //get all recipes
    public List<Recipe>getAllRecipes(){
        return recipeRepository.findAll();
    }
    // get by id
    public Recipe getRecipeById(Long id){
        return recipeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Recipe not found with id:" + id));
    }

    // update by id
    public Recipe updatedRecipe(Long id, Recipe updatedRecipe){
        Recipe existingRecipe = getRecipeById(id);

        existingRecipe.setRecipeName((updatedRecipe.getRecipeName()));
        existingRecipe.setCategory((updatedRecipe.getCategory()));
        existingRecipe.setIngredients((updatedRecipe.getIngredients()));
        existingRecipe.setCookingTime((updatedRecipe.getCookingTime()));
        existingRecipe.setDifficulty((updatedRecipe.getDifficulty()));

        return recipeRepository.save(existingRecipe);

    }
    // delete by id
    public void deleteRecipe(Long id){
        Recipe existingRecipe = getRecipeById(id);
        recipeRepository.delete(existingRecipe);
    }

}
