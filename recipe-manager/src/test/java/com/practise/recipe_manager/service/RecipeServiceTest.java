package com.practise.recipe_manager.service;




import com.practise.recipe_manager.entity.Recipe;
import com.practise.recipe_manager.repository.RecipeRepository;


import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Optional;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RecipeServiceTest {

    @Mock
    private RecipeRepository recipeRepository;

    @InjectMocks
    private RecipeService recipeService;

    // CREATE TEST
    @Test
    void createRecipeTest() {

        Recipe recipe = new Recipe();
        recipe.setRecipeName("Pizza");
        recipe.setCategory("Italian");

        when(recipeRepository.save(recipe))
                .thenReturn(recipe);

        Recipe result = recipeService.createdRecipe(recipe);

        assertNotNull(result);
        assertEquals("Pizza", result.getRecipeName());

        verify(recipeRepository, times(1)).save(recipe);
    }

    // GET ALL TEST
    @Test
    void getAllRecipesTest() {

        Recipe recipe1 = new Recipe();
        recipe1.setRecipeName("Pizza");

        Recipe recipe2 = new Recipe();
        recipe2.setRecipeName("Burger");

        List<Recipe> recipes = Arrays.asList(recipe1, recipe2);

        when(recipeRepository.findAll()).thenReturn(recipes);

        List<Recipe> result = recipeService.getAllRecipes();

        assertEquals(2, result.size());

        verify(recipeRepository, times(1)).findAll();
    }

    // GET BY ID TEST
    @Test
    void getRecipeByIdTest() {

        Recipe recipe = new Recipe();
        recipe.setRecipeName("Pizza");

        when(recipeRepository.findById(1L))
                .thenReturn(Optional.of(recipe));

        Recipe result = recipeService.getRecipeById(1L);

        assertNotNull(result);
        assertEquals("Pizza", result.getRecipeName());
    }

    // GET BY ID - NOT FOUND TEST
    @Test
    void getRecipeByIdNotFoundTest() {

        when(recipeRepository.findById(10L))
                .thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> recipeService.getRecipeById(10L)
        );

        assertTrue(exception.getMessage().contains("Recipe not found"));
    }

    // UPDATE TEST
    @Test
    void updateRecipeTest() {

        Recipe existingRecipe = new Recipe();
        existingRecipe.setRecipeName("Pizza");

        Recipe updatedRecipe = new Recipe();
        updatedRecipe.setRecipeName("Cheese Pizza");
        updatedRecipe.setCategory("Italian");
        updatedRecipe.setIngredients("Cheese, Flour");
        updatedRecipe.setCookingTime(25);
        updatedRecipe.setDifficulty("Medium");

        when(recipeRepository.findById(1L))
                .thenReturn(Optional.of(existingRecipe));

        when(recipeRepository.save(any(Recipe.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Recipe result = recipeService.updatedRecipe(1L, updatedRecipe);

        assertEquals("Cheese Pizza", result.getRecipeName());

        verify(recipeRepository).save(existingRecipe);
    }

    // DELETE TEST
    @Test
    void deleteRecipeTest() {

        Recipe recipe = new Recipe();
        recipe.setRecipeName("Pizza");

        when(recipeRepository.findById(1L))
                .thenReturn(Optional.of(recipe));

        recipeService.deleteRecipe(1L);

        verify(recipeRepository, times(1)).delete(recipe);
    }
}
