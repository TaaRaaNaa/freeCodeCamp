// Medical Condition Profiles and Nutrition Guidelines
const medicalProfiles = {
    diabetes: {
        name: "Diabetes",
        nutritionModifiers: {
            carbs: -0.2, // Reduce carbs by 20%
            fiber: 0.3,  // Increase fiber by 30%
            sugar: -0.5, // Reduce sugar by 50%
            sodium: -0.15 // Reduce sodium by 15%
        },
        recommendations: [
            {
                type: "warning",
                title: "Carbohydrate Management",
                text: "Focus on complex carbohydrates and limit simple sugars. Aim for 45-65g carbs per meal."
            },
            {
                type: "info",
                title: "Fiber Intake",
                text: "Increase fiber intake to help regulate blood sugar. Aim for 25-35g daily."
            },
            {
                type: "success",
                title: "Meal Timing",
                text: "Eat regular meals at consistent times to help maintain stable blood glucose levels."
            },
            {
                type: "warning",
                title: "Foods to Limit",
                text: "Avoid sugary drinks, refined grains, and processed foods high in added sugars."
            }
        ],
        specificGoals: {
            glycemicIndex: "Focus on low GI foods (GI < 55)",
            mealFrequency: "3 main meals + 2-3 small snacks",
            hydration: "8-10 glasses of water daily"
        }
    },

    obesity: {
        name: "Obesity",
        nutritionModifiers: {
            calories: -0.25, // Reduce calories by 25% for weight loss
            protein: 0.2,    // Increase protein by 20%
            fat: -0.15,      // Reduce fat by 15%
            fiber: 0.4       // Increase fiber by 40%
        },
        recommendations: [
            {
                type: "info",
                title: "Caloric Deficit",
                text: "Maintain a moderate caloric deficit of 500-750 calories daily for sustainable weight loss."
            },
            {
                type: "success",
                title: "Protein Priority",
                text: "Increase protein intake to preserve muscle mass during weight loss. Aim for 1.2-1.6g per kg body weight."
            },
            {
                type: "warning",
                title: "Portion Control",
                text: "Use smaller plates, measure portions, and eat slowly to improve satiety signals."
            },
            {
                type: "info",
                title: "Meal Composition",
                text: "Fill half your plate with vegetables, quarter with lean protein, and quarter with whole grains."
            }
        ],
        specificGoals: {
            weightLossRate: "1-2 pounds per week",
            exerciseGoal: "150 minutes moderate activity weekly",
            waterIntake: "Drink water before meals"
        }
    },

    thyroid: {
        name: "Thyroid Issues",
        nutritionModifiers: {
            iodine: 0.15,    // Moderate iodine increase
            selenium: 0.25,  // Increase selenium
            calories: 0.1,   // Slight calorie increase for hypothyroid
            fiber: 0.2       // Moderate fiber increase
        },
        recommendations: [
            {
                type: "info",
                title: "Iodine Balance",
                text: "Maintain adequate but not excessive iodine intake. Include iodized salt and seafood in moderation."
            },
            {
                type: "success",
                title: "Selenium Sources",
                text: "Include Brazil nuts, seafood, and lean meats for selenium, which supports thyroid function."
            },
            {
                type: "warning",
                title: "Goitrogenic Foods",
                text: "Limit raw cruciferous vegetables (broccoli, cabbage) if hypothyroid. Cooking reduces goitrogens."
            },
            {
                type: "info",
                title: "Medication Timing",
                text: "Take thyroid medication on empty stomach, wait 1 hour before eating, especially calcium-rich foods."
            }
        ],
        specificGoals: {
            metabolicSupport: "Regular meals to support metabolism",
            supplementation: "Consider selenium and vitamin D",
            avoidance: "Limit soy products if hypothyroid"
        }
    },

    pcod: {
        name: "PCOD/PCOS",
        nutritionModifiers: {
            carbs: -0.25,    // Reduce carbs by 25%
            protein: 0.25,   // Increase protein by 25%
            fiber: 0.35,     // Increase fiber by 35%
            sugar: -0.6,     // Reduce sugar by 60%
            omega3: 0.5      // Increase omega-3 fats
        },
        recommendations: [
            {
                type: "warning",
                title: "Insulin Management",
                text: "Follow a low-glycemic diet to improve insulin sensitivity. Avoid refined carbs and sugary foods."
            },
            {
                type: "success",
                title: "Anti-inflammatory Foods",
                text: "Include omega-3 rich foods like fatty fish, walnuts, and flaxseeds to reduce inflammation."
            },
            {
                type: "info",
                title: "Meal Timing",
                text: "Eat smaller, frequent meals to help stabilize blood sugar and hormone levels."
            },
            {
                type: "warning",
                title: "Weight Management",
                text: "Even modest weight loss (5-10%) can significantly improve PCOS symptoms."
            }
        ],
        specificGoals: {
            carbRatio: "40% or less of total calories from carbs",
            proteinGoal: "25-30% of calories from protein",
            exerciseType: "Combine cardio with resistance training"
        }
    },

    hypertension: {
        name: "Hypertension",
        nutritionModifiers: {
            sodium: -0.4,    // Reduce sodium by 40%
            potassium: 0.3,  // Increase potassium by 30%
            magnesium: 0.2,  // Increase magnesium by 20%
            calcium: 0.15    // Increase calcium by 15%
        },
        recommendations: [
            {
                type: "warning",
                title: "Sodium Restriction",
                text: "Limit sodium to less than 2,300mg daily (ideally 1,500mg). Avoid processed and restaurant foods."
            },
            {
                type: "success",
                title: "DASH Diet",
                text: "Follow DASH eating pattern: emphasize fruits, vegetables, whole grains, and lean proteins."
            },
            {
                type: "info",
                title: "Potassium-Rich Foods",
                text: "Include bananas, oranges, spinach, and beans to help counteract sodium's effects."
            },
            {
                type: "warning",
                title: "Alcohol Moderation",
                text: "Limit alcohol to 1 drink/day for women, 2 for men. Excessive alcohol raises blood pressure."
            }
        ],
        specificGoals: {
            bloodPressureTarget: "Less than 130/80 mmHg",
            dashCompliance: "Follow DASH diet principles",
            weightGoal: "Maintain healthy BMI (18.5-24.9)"
        }
    },

    heart_disease: {
        name: "Heart Disease",
        nutritionModifiers: {
            saturatedFat: -0.5,  // Reduce saturated fat by 50%
            transFat: -0.9,      // Eliminate trans fats
            omega3: 0.6,         // Increase omega-3 by 60%
            fiber: 0.3,          // Increase fiber by 30%
            sodium: -0.35        // Reduce sodium by 35%
        },
        recommendations: [
            {
                type: "warning",
                title: "Heart-Healthy Fats",
                text: "Choose unsaturated fats from olive oil, nuts, and avocados. Limit saturated fat to <7% of calories."
            },
            {
                type: "success",
                title: "Omega-3 Fatty Acids",
                text: "Eat fatty fish twice weekly or consider supplements. Omega-3s reduce inflammation and protect the heart."
            },
            {
                type: "info",
                title: "Whole Grains",
                text: "Choose whole grains over refined grains. They help lower cholesterol and provide sustained energy."
            },
            {
                type: "warning",
                title: "Cholesterol Management",
                text: "Limit dietary cholesterol to <200mg daily. Focus on soluble fiber to help lower LDL cholesterol."
            }
        ],
        specificGoals: {
            cholesterolTarget: "LDL <100 mg/dL (or <70 for high risk)",
            fishIntake: "2 servings fatty fish per week",
            plantSterols: "Consider foods with added plant sterols"
        }
    }
};

// Base calorie calculation using Mifflin-St Jeor Equation
function calculateBaseCalories(age, gender, activityLevel) {
    let bmr;
    
    // Base BMR calculation (using average weight assumptions)
    if (gender === 'male') {
        bmr = 88.362 + (13.397 * 75) + (4.799 * 175) - (5.677 * age); // Assuming 75kg, 175cm
    } else if (gender === 'female') {
        bmr = 447.593 + (9.247 * 65) + (3.098 * 165) - (4.330 * age); // Assuming 65kg, 165cm
    } else {
        // Average for other
        bmr = (88.362 + 447.593) / 2 + (13.397 * 70) + (4.799 * 170) - (5.677 * age);
    }
    
    // Activity level multipliers
    const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        extra: 1.9
    };
    
    return Math.round(bmr * (activityMultipliers[activityLevel] || 1.2));
}

// Calculate personalized nutrition goals based on profile and conditions
function calculatePersonalizedGoals(profile, selectedConditions) {
    const { age, gender, activityLevel } = profile;
    
    // Start with base calculations
    let calories = calculateBaseCalories(age, gender, activityLevel);
    let protein = Math.round(calories * 0.15 / 4); // 15% of calories from protein
    let carbs = Math.round(calories * 0.50 / 4);   // 50% of calories from carbs
    let fat = Math.round(calories * 0.30 / 9);     // 30% of calories from fat
    
    // Apply condition modifiers
    let totalModifiers = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
        sugar: 0,
        sodium: 0
    };
    
    selectedConditions.forEach(condition => {
        if (medicalProfiles[condition] && medicalProfiles[condition].nutritionModifiers) {
            const modifiers = medicalProfiles[condition].nutritionModifiers;
            Object.keys(modifiers).forEach(nutrient => {
                if (totalModifiers.hasOwnProperty(nutrient)) {
                    totalModifiers[nutrient] += modifiers[nutrient];
                }
            });
        }
    });
    
    // Apply modifiers
    calories = Math.round(calories * (1 + totalModifiers.calories));
    protein = Math.round(protein * (1 + totalModifiers.protein));
    carbs = Math.round(carbs * (1 + totalModifiers.carbs));
    fat = Math.round(fat * (1 + totalModifiers.fat));
    
    return {
        calories,
        protein,
        carbs,
        fat,
        fiber: Math.max(25, Math.round(25 * (1 + totalModifiers.fiber))),
        sodium: Math.max(1500, Math.round(2300 * (1 + totalModifiers.sodium)))
    };
}

// Get combined recommendations for selected conditions
function getConditionRecommendations(selectedConditions) {
    let allRecommendations = [];
    
    selectedConditions.forEach(condition => {
        if (medicalProfiles[condition] && medicalProfiles[condition].recommendations) {
            const conditionName = medicalProfiles[condition].name;
            medicalProfiles[condition].recommendations.forEach(rec => {
                allRecommendations.push({
                    ...rec,
                    condition: conditionName
                });
            });
        }
    });
    
    return allRecommendations;
}

// Get food recommendations based on conditions
function getFoodRecommendations(selectedConditions) {
    const recommendations = {
        encouraged: [],
        limited: [],
        avoided: []
    };
    
    if (selectedConditions.includes('diabetes')) {
        recommendations.encouraged.push('Leafy greens', 'Whole grains', 'Lean proteins', 'Nuts and seeds');
        recommendations.limited.push('Refined carbs', 'Sugary drinks', 'White bread');
        recommendations.avoided.push('Candy', 'Cookies', 'Sweetened cereals');
    }
    
    if (selectedConditions.includes('obesity')) {
        recommendations.encouraged.push('Vegetables', 'Lean proteins', 'High-fiber foods', 'Water-rich foods');
        recommendations.limited.push('Fried foods', 'High-calorie drinks', 'Large portions');
        recommendations.avoided.push('Fast food', 'Processed snacks', 'Sugary desserts');
    }
    
    if (selectedConditions.includes('thyroid')) {
        recommendations.encouraged.push('Iodized salt', 'Seafood', 'Brazil nuts', 'Lean meats');
        recommendations.limited.push('Raw cruciferous vegetables', 'Soy products');
        recommendations.avoided.push('Excessive iodine supplements');
    }
    
    if (selectedConditions.includes('pcod')) {
        recommendations.encouraged.push('Low-GI foods', 'Omega-3 rich fish', 'Anti-inflammatory spices', 'Fiber-rich foods');
        recommendations.limited.push('Refined sugars', 'High-GI foods', 'Processed foods');
        recommendations.avoided.push('Sugary drinks', 'White rice', 'Pastries');
    }
    
    if (selectedConditions.includes('hypertension')) {
        recommendations.encouraged.push('Potassium-rich foods', 'DASH diet foods', 'Low-sodium options', 'Whole grains');
        recommendations.limited.push('Processed meats', 'Canned soups', 'Restaurant meals');
        recommendations.avoided.push('High-sodium foods', 'Excessive alcohol', 'Energy drinks');
    }
    
    if (selectedConditions.includes('heart_disease')) {
        recommendations.encouraged.push('Fatty fish', 'Olive oil', 'Nuts', 'Whole grains', 'Berries');
        recommendations.limited.push('Saturated fats', 'Red meat', 'Full-fat dairy');
        recommendations.avoided.push('Trans fats', 'Fried foods', 'Processed meats');
    }
    
    return recommendations;
}