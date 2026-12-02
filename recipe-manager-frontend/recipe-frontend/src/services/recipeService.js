import axios from "axios";

const API_URL = "http://localhost:8080/api/recipes";

// get all recipes
export const getAllRecipes = () => {

    return axios.get(API_URL);
};

//create recipe
export const createRecipe = (recipe) => {
    return axios.post(API_URL, recipe);
};
 
//update recipe
export const updateRecipe = (id, recipe) => {
    return axios.put(`${API_URL}/${id}`, recipe);
};

// delete recipe
export const deleteRecipe = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

// get recipe by id 
export const getRecipeById = (id) => {
    return axios.get(`${API_URL}/${id}`);
}