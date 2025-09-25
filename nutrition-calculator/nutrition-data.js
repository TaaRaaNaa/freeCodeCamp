// Comprehensive nutrition database (per 100g)
const nutritionDatabase = {
    // Fruits
    "apple": {
        name: "Apple",
        category: "Fruits",
        calories: 52,
        protein: 0.3,
        carbs: 14,
        fat: 0.2,
        fiber: 2.4,
        sugar: 10.4,
        sodium: 1,
        calcium: 6
    },
    "banana": {
        name: "Banana",
        category: "Fruits",
        calories: 89,
        protein: 1.1,
        carbs: 23,
        fat: 0.3,
        fiber: 2.6,
        sugar: 12.2,
        sodium: 1,
        calcium: 5
    },
    "orange": {
        name: "Orange",
        category: "Fruits",
        calories: 47,
        protein: 0.9,
        carbs: 12,
        fat: 0.1,
        fiber: 2.4,
        sugar: 9.4,
        sodium: 0,
        calcium: 40
    },
    "strawberry": {
        name: "Strawberry",
        category: "Fruits",
        calories: 32,
        protein: 0.7,
        carbs: 8,
        fat: 0.3,
        fiber: 2,
        sugar: 4.9,
        sodium: 1,
        calcium: 16
    },
    "grapes": {
        name: "Grapes",
        category: "Fruits",
        calories: 62,
        protein: 0.6,
        carbs: 16,
        fat: 0.2,
        fiber: 0.9,
        sugar: 16,
        sodium: 2,
        calcium: 10
    },
    "avocado": {
        name: "Avocado",
        category: "Fruits",
        calories: 160,
        protein: 2,
        carbs: 9,
        fat: 15,
        fiber: 7,
        sugar: 0.7,
        sodium: 7,
        calcium: 12
    },

    // Vegetables
    "broccoli": {
        name: "Broccoli",
        category: "Vegetables",
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4,
        fiber: 2.6,
        sugar: 1.5,
        sodium: 33,
        calcium: 47
    },
    "spinach": {
        name: "Spinach",
        category: "Vegetables",
        calories: 23,
        protein: 2.9,
        carbs: 3.6,
        fat: 0.4,
        fiber: 2.2,
        sugar: 0.4,
        sodium: 79,
        calcium: 99
    },
    "carrot": {
        name: "Carrot",
        category: "Vegetables",
        calories: 41,
        protein: 0.9,
        carbs: 10,
        fat: 0.2,
        fiber: 2.8,
        sugar: 4.7,
        sodium: 69,
        calcium: 33
    },
    "tomato": {
        name: "Tomato",
        category: "Vegetables",
        calories: 18,
        protein: 0.9,
        carbs: 3.9,
        fat: 0.2,
        fiber: 1.2,
        sugar: 2.6,
        sodium: 5,
        calcium: 10
    },
    "cucumber": {
        name: "Cucumber",
        category: "Vegetables",
        calories: 16,
        protein: 0.7,
        carbs: 4,
        fat: 0.1,
        fiber: 0.5,
        sugar: 1.7,
        sodium: 2,
        calcium: 16
    },
    "bell pepper": {
        name: "Bell Pepper",
        category: "Vegetables",
        calories: 31,
        protein: 1,
        carbs: 7,
        fat: 0.3,
        fiber: 2.5,
        sugar: 4.2,
        sodium: 4,
        calcium: 7
    },
    "onion": {
        name: "Onion",
        category: "Vegetables",
        calories: 40,
        protein: 1.1,
        carbs: 9.3,
        fat: 0.1,
        fiber: 1.7,
        sugar: 4.2,
        sodium: 4,
        calcium: 23
    },
    "potato": {
        name: "Potato",
        category: "Vegetables",
        calories: 77,
        protein: 2,
        carbs: 17,
        fat: 0.1,
        fiber: 2.2,
        sugar: 0.8,
        sodium: 6,
        calcium: 12
    },
    "sweet potato": {
        name: "Sweet Potato",
        category: "Vegetables",
        calories: 86,
        protein: 1.6,
        carbs: 20,
        fat: 0.1,
        fiber: 3,
        sugar: 4.2,
        sodium: 54,
        calcium: 30
    },

    // Proteins
    "chicken breast": {
        name: "Chicken Breast",
        category: "Proteins",
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6,
        fiber: 0,
        sugar: 0,
        sodium: 74,
        calcium: 15
    },
    "salmon": {
        name: "Salmon",
        category: "Proteins",
        calories: 208,
        protein: 22,
        carbs: 0,
        fat: 13,
        fiber: 0,
        sugar: 0,
        sodium: 44,
        calcium: 9
    },
    "eggs": {
        name: "Eggs",
        category: "Proteins",
        calories: 155,
        protein: 13,
        carbs: 1.1,
        fat: 11,
        fiber: 0,
        sugar: 1.1,
        sodium: 124,
        calcium: 56
    },
    "ground beef": {
        name: "Ground Beef (85% lean)",
        category: "Proteins",
        calories: 250,
        protein: 26,
        carbs: 0,
        fat: 15,
        fiber: 0,
        sugar: 0,
        sodium: 75,
        calcium: 18
    },
    "tuna": {
        name: "Tuna",
        category: "Proteins",
        calories: 184,
        protein: 30,
        carbs: 0,
        fat: 6.3,
        fiber: 0,
        sugar: 0,
        sodium: 43,
        calcium: 8
    },
    "tofu": {
        name: "Tofu",
        category: "Proteins",
        calories: 76,
        protein: 8,
        carbs: 1.9,
        fat: 4.8,
        fiber: 0.3,
        sugar: 0.6,
        sodium: 7,
        calcium: 350
    },
    "black beans": {
        name: "Black Beans",
        category: "Proteins",
        calories: 132,
        protein: 8.9,
        carbs: 23,
        fat: 0.5,
        fiber: 8.7,
        sugar: 0.3,
        sodium: 2,
        calcium: 27
    },
    "lentils": {
        name: "Lentils",
        category: "Proteins",
        calories: 116,
        protein: 9,
        carbs: 20,
        fat: 0.4,
        fiber: 7.9,
        sugar: 1.8,
        sodium: 2,
        calcium: 19
    },

    // Grains & Carbs
    "white rice": {
        name: "White Rice (cooked)",
        category: "Grains",
        calories: 130,
        protein: 2.7,
        carbs: 28,
        fat: 0.3,
        fiber: 0.4,
        sugar: 0.1,
        sodium: 1,
        calcium: 28
    },
    "brown rice": {
        name: "Brown Rice (cooked)",
        category: "Grains",
        calories: 112,
        protein: 2.6,
        carbs: 23,
        fat: 0.9,
        fiber: 1.8,
        sugar: 0.4,
        sodium: 5,
        calcium: 20
    },
    "quinoa": {
        name: "Quinoa (cooked)",
        category: "Grains",
        calories: 120,
        protein: 4.4,
        carbs: 22,
        fat: 1.9,
        fiber: 2.8,
        sugar: 0.9,
        sodium: 7,
        calcium: 17
    },
    "oatmeal": {
        name: "Oatmeal (cooked)",
        category: "Grains",
        calories: 68,
        protein: 2.4,
        carbs: 12,
        fat: 1.4,
        fiber: 1.7,
        sugar: 0.3,
        sodium: 4,
        calcium: 9
    },
    "whole wheat bread": {
        name: "Whole Wheat Bread",
        category: "Grains",
        calories: 247,
        protein: 13,
        carbs: 41,
        fat: 4.2,
        fiber: 7,
        sugar: 5.9,
        sodium: 400,
        calcium: 107
    },
    "white bread": {
        name: "White Bread",
        category: "Grains",
        calories: 265,
        protein: 9,
        carbs: 49,
        fat: 3.2,
        fiber: 2.7,
        sugar: 5.7,
        sodium: 681,
        calcium: 151
    },
    "pasta": {
        name: "Pasta (cooked)",
        category: "Grains",
        calories: 131,
        protein: 5,
        carbs: 25,
        fat: 1.1,
        fiber: 1.8,
        sugar: 0.6,
        sodium: 1,
        calcium: 7
    },

    // Dairy
    "milk": {
        name: "Milk (2%)",
        category: "Dairy",
        calories: 50,
        protein: 3.4,
        carbs: 5,
        fat: 2,
        fiber: 0,
        sugar: 5,
        sodium: 44,
        calcium: 125
    },
    "greek yogurt": {
        name: "Greek Yogurt (plain)",
        category: "Dairy",
        calories: 59,
        protein: 10,
        carbs: 3.6,
        fat: 0.4,
        fiber: 0,
        sugar: 3.6,
        sodium: 36,
        calcium: 110
    },
    "cheddar cheese": {
        name: "Cheddar Cheese",
        category: "Dairy",
        calories: 403,
        protein: 25,
        carbs: 3.1,
        fat: 33,
        fiber: 0,
        sugar: 0.1,
        sodium: 653,
        calcium: 710
    },
    "cottage cheese": {
        name: "Cottage Cheese",
        category: "Dairy",
        calories: 98,
        protein: 11,
        carbs: 3.4,
        fat: 4.3,
        fiber: 0,
        sugar: 2.7,
        sodium: 364,
        calcium: 83
    },

    // Nuts & Seeds
    "almonds": {
        name: "Almonds",
        category: "Nuts & Seeds",
        calories: 579,
        protein: 21,
        carbs: 22,
        fat: 50,
        fiber: 12,
        sugar: 4.4,
        sodium: 1,
        calcium: 269
    },
    "walnuts": {
        name: "Walnuts",
        category: "Nuts & Seeds",
        calories: 654,
        protein: 15,
        carbs: 14,
        fat: 65,
        fiber: 6.7,
        sugar: 2.6,
        sodium: 2,
        calcium: 98
    },
    "peanut butter": {
        name: "Peanut Butter",
        category: "Nuts & Seeds",
        calories: 588,
        protein: 25,
        carbs: 20,
        fat: 50,
        fiber: 6,
        sugar: 9.2,
        sodium: 17,
        calcium: 43
    },
    "chia seeds": {
        name: "Chia Seeds",
        category: "Nuts & Seeds",
        calories: 486,
        protein: 17,
        carbs: 42,
        fat: 31,
        fiber: 34,
        sugar: 0,
        sodium: 16,
        calcium: 631
    },
    "sunflower seeds": {
        name: "Sunflower Seeds",
        category: "Nuts & Seeds",
        calories: 584,
        protein: 21,
        carbs: 20,
        fat: 51,
        fiber: 8.6,
        sugar: 2.6,
        sodium: 9,
        calcium: 78
    },

    // Oils & Fats
    "olive oil": {
        name: "Olive Oil",
        category: "Oils & Fats",
        calories: 884,
        protein: 0,
        carbs: 0,
        fat: 100,
        fiber: 0,
        sugar: 0,
        sodium: 2,
        calcium: 1
    },
    "butter": {
        name: "Butter",
        category: "Oils & Fats",
        calories: 717,
        protein: 0.9,
        carbs: 0.1,
        fat: 81,
        fiber: 0,
        sugar: 0.1,
        sodium: 11,
        calcium: 24
    },

    // Beverages
    "orange juice": {
        name: "Orange Juice",
        category: "Beverages",
        calories: 45,
        protein: 0.7,
        carbs: 10,
        fat: 0.2,
        fiber: 0.2,
        sugar: 8.1,
        sodium: 1,
        calcium: 11
    },
    "coffee": {
        name: "Coffee (black)",
        category: "Beverages",
        calories: 2,
        protein: 0.3,
        carbs: 0.5,
        fat: 0,
        fiber: 0,
        sugar: 0,
        sodium: 5,
        calcium: 5
    },
    "green tea": {
        name: "Green Tea",
        category: "Beverages",
        calories: 1,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
        sugar: 0,
        sodium: 3,
        calcium: 3
    }
};

// Function to search foods
function searchFoods(query) {
    if (!query || query.length < 2) return [];
    
    const searchTerm = query.toLowerCase();
    const results = [];
    
    for (const [key, food] of Object.entries(nutritionDatabase)) {
        if (food.name.toLowerCase().includes(searchTerm) || 
            key.includes(searchTerm) ||
            food.category.toLowerCase().includes(searchTerm)) {
            results.push({
                key: key,
                ...food
            });
        }
    }
    
    return results.slice(0, 10); // Limit to 10 results
}

// Function to get food by key
function getFoodData(key) {
    return nutritionDatabase[key] || null;
}