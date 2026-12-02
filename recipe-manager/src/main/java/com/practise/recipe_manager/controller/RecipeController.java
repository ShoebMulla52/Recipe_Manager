package com.practise.recipe_manager.controller;

import com.practise.recipe_manager.entity.Recipe;
import com.practise.recipe_manager.service.RecipeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:5173")
public class RecipeController {

   // constructor injection
    private final RecipeService recipeService;

    public RecipeController(RecipeService recipeService){
        this.recipeService = recipeService;
    }

    // create recipe
    @PostMapping
    public ResponseEntity<Recipe> createdRecipe(@RequestBody Recipe recipe){
        Recipe savedRecipe = recipeService.createdRecipe(recipe);
        return  new ResponseEntity<>(
                savedRecipe, HttpStatus.CREATED

        );

    }

    @GetMapping
    public ResponseEntity<List<Recipe>> getAllRecipes(){
        return ResponseEntity.ok(
                recipeService.getAllRecipes()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Recipe> getRecipeById(
            @PathVariable long id){
        return ResponseEntity.ok(
                recipeService.getRecipeById(id)
        );

    }

    @PutMapping("/{id}")
    public ResponseEntity<Recipe> updatedRecipe(
            @PathVariable Long id,
            @RequestBody Recipe recipe){
        return ResponseEntity.ok(
                recipeService.updatedRecipe(id, recipe)
        );

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRecipe(
            @PathVariable long id
    ){
        recipeService.deleteRecipe(id);

        return ResponseEntity.noContent().build();
    }

}
