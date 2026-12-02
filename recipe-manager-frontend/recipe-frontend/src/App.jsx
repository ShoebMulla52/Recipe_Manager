
import { useState, useEffect } from "react";

import {
    getAllRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
} from "./services/recipeService";

import "./App.css";

function App() {
    const [recipes, setRecipes] = useState([]);
    const [formData, setFormData] = useState({
        recipeName: "",
        category: "",
        ingredients: "",
        cookingTime: "",
        difficulty: ""
    });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState("");

    // GET all recipes
    const fetchRecipes = async () => {
        try {
            const response = await getAllRecipes();
            setRecipes(response.data);
        } catch (error) {
            console.error("Error fetching recipes:", error);
            setNotice("Unable to load recipes");
        } finally {
            setLoading(false);
        }
    };

    // Fetch recipes when component loads
    useEffect(() => {
        let ignore = false;

        getAllRecipes()
            .then((response) => {
                if (!ignore) setRecipes(response.data);
            })
            .catch((error) => {
                console.error("Error fetching recipes:", error);
                if (!ignore) setNotice("Unable to load recipes");
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // CREATE / UPDATE recipe
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const recipe = {
                ...formData,
                cookingTime: Number(formData.cookingTime)
            };

            if (editingId) {
                await updateRecipe(editingId, recipe);
                setNotice("Recipe updated successfully");
            } else {
                await createRecipe(recipe);
                setNotice("Recipe created successfully");
            }

            resetForm();
            fetchRecipes();

        } catch (error) {
            console.error("Error saving recipe:", error);
            setNotice("Unable to save recipe");
        }
    };

    // Edit recipe
    const handleEdit = (recipe) => {
        setFormData({
            recipeName: recipe.recipeName,
            category: recipe.category,
            ingredients: recipe.ingredients,
            cookingTime: recipe.cookingTime,
            difficulty: recipe.difficulty
        });

        setEditingId(recipe.id);
        document.querySelector(".recipe-form-panel")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    // Delete recipe
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this recipe?")) {
            return;
        }

        try {
            await deleteRecipe(id);
            setNotice("Recipe deleted successfully");
            fetchRecipes();
        } catch (error) {
            console.error("Error deleting recipe:", error);
            setNotice("Unable to delete recipe");
        }
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            recipeName: "",
            category: "",
            ingredients: "",
            cookingTime: "",
            difficulty: ""
        });

        setEditingId(null);
    };

    useEffect(() => {
        if (!notice) return undefined;
        const timer = window.setTimeout(() => setNotice(""), 3200);
        return () => window.clearTimeout(timer);
    }, [notice]);

    const categories = ["All", ...new Set(recipes
        .map((recipe) => recipe.category)
        .filter(Boolean))];

    const filteredRecipes = recipes.filter((recipe) => {
        const matchesSearch = [recipe.recipeName, recipe.category, recipe.ingredients]
            .join(" ")
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
        const matchesCategory =
            categoryFilter === "All" || recipe.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const averageTime = recipes.length
        ? Math.round(recipes.reduce((sum, recipe) =>
            sum + Number(recipe.cookingTime || 0), 0) / recipes.length)
        : 0;

    return (
        <main className="app-shell">
            {notice && <div className="toast" role="status">{notice}</div>}

            <header className="topbar">
                <div className="brand">
                    <div className="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M7 3v7M4.5 3v4.5A2.5 2.5 0 0 0 7 10h0a2.5 2.5 0 0 0 2.5-2.5V3M7 10v11M16 3v18M16 3c3.2 2.2 3.8 6.6 0 9" />
                        </svg>
                    </div>
                    <div>
                        <p className="brand-name">Recipe Manager</p>
                        <p className="brand-caption">Your kitchen, organized</p>
                    </div>
                </div>
                <div className="topbar-count">
                    <span>{recipes.length}</span>
                    recipes saved
                </div>
            </header>

            <div className="dashboard">
                <aside className="recipe-form-panel">
                    <div className="panel-heading">
                        <div>
                            <p className="eyebrow">{editingId ? "Editing recipe" : "New creation"}</p>
                            <h1>{editingId ? "Update recipe" : "Add a recipe"}</h1>
                        </div>
                        <div className="heading-icon" aria-hidden="true">
                            {editingId ? "✎" : "+"}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <label>
                            <span>Recipe name</span>
                            <input
                                type="text"
                                name="recipeName"
                                placeholder="e.g. Creamy tomato pasta"
                                value={formData.recipeName}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <div className="form-row">
                            <label>
                                <span>Category</span>
                                <input
                                    type="text"
                                    name="category"
                                    placeholder="Italian"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                />
                            </label>
                            <label>
                                <span>Cooking time</span>
                                <div className="input-with-unit">
                                    <input
                                        type="number"
                                        name="cookingTime"
                                        placeholder="30"
                                        value={formData.cookingTime}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                    />
                                    <small>min</small>
                                </div>
                            </label>
                        </div>

                        <label>
                            <span>Ingredients</span>
                            <textarea
                                name="ingredients"
                                placeholder="List the ingredients..."
                                value={formData.ingredients}
                                onChange={handleChange}
                                rows="4"
                                required
                            />
                        </label>

                        <label>
                            <span>Difficulty</span>
                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Choose a level</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </label>

                        <div className="form-actions">
                            <button type="submit" className="primary-btn">
                                {editingId ? "Save changes" : "Add recipe"}
                            </button>
                            {editingId && (
                                <button type="button" onClick={resetForm} className="cancel-btn">
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </aside>

                <section className="recipes-section">
                    <div className="recipes-heading">
                        <div>
                            <p className="eyebrow">My collection</p>
                            <h2>All recipes <span>{recipes.length}</span></h2>
                        </div>
                        <div className="summary-card">
                            <span>Avg. cooking time</span>
                            <strong>{averageTime} min</strong>
                        </div>
                    </div>

                    <div className="filters">
                        <label className="search-field">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="11" cy="11" r="6" />
                                <path d="m16 16 4 4" />
                            </svg>
                            <input
                                type="search"
                                placeholder="Search recipes or ingredients"
                                value={searchTerm}
                                onChange={(event) => setSearchTerm(event.target.value)}
                            />
                        </label>
                        <select
                            className="category-filter"
                            aria-label="Filter by category"
                            value={categoryFilter}
                            onChange={(event) => setCategoryFilter(event.target.value)}
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category === "All" ? "All categories" : category}
                                </option>
                            ))}
                        </select>
                    </div>

                    {loading ? (
                        <div className="empty-state">
                            <div className="spinner" />
                            <p>Loading your recipes...</p>
                        </div>
                    ) : filteredRecipes.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon" aria-hidden="true">🍲</div>
                            <h3>{recipes.length ? "No matching recipes" : "No recipes yet"}</h3>
                            <p>
                                {recipes.length
                                    ? "Try another search or category."
                                    : "Add your first recipe using the form."}
                            </p>
                        </div>
                    ) : (
                        <div className="recipe-list">
                            {filteredRecipes.map((recipe) => (
                                <article className="recipe-card" key={recipe.id}>
                                    <div className="card-accent" />
                                    <div className="card-top">
                                        <span className="category-tag">{recipe.category}</span>
                                        <span className={`difficulty difficulty-${String(recipe.difficulty).toLowerCase()}`}>
                                            {recipe.difficulty}
                                        </span>
                                    </div>
                                    <h3>{recipe.recipeName}</h3>
                                    <div className="ingredient-preview">
                                        <span>Ingredients</span>
                                        <p>{recipe.ingredients}</p>
                                    </div>
                                    <div className="card-footer">
                                        <div className="time">
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <circle cx="12" cy="12" r="8" />
                                                <path d="M12 7v5l3 2" />
                                            </svg>
                                            <strong>{recipe.cookingTime}</strong> min
                                        </div>
                                        <div className="card-actions">
                                            <button
                                                type="button"
                                                className="icon-btn"
                                                onClick={() => handleEdit(recipe)}
                                                aria-label={`Edit ${recipe.recipeName}`}
                                                title="Edit recipe"
                                            >
                                                <svg viewBox="0 0 24 24">
                                                    <path d="M13.5 6.5 17.5 10.5M4 20l4.2-1 10.9-10.9a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                className="icon-btn delete-btn"
                                                onClick={() => handleDelete(recipe.id)}
                                                aria-label={`Delete ${recipe.recipeName}`}
                                                title="Delete recipe"
                                            >
                                                <svg viewBox="0 0 24 24">
                                                    <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 10v7M14 10v7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default App;
