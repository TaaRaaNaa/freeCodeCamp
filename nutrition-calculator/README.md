# 🧮 Nutrition Calculator

A modern, responsive web application for tracking daily nutrition intake. Built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **🔍 Food Search**: Search from a comprehensive database of common foods
- **📊 Nutrition Tracking**: Track calories, protein, carbs, fat, fiber, sugar, sodium, and calcium
- **🎯 Daily Goals**: Monitor progress against daily nutrition goals with visual progress bars
- **🏥 Medical Conditions**: Personalized nutrition goals based on medical conditions
- **💊 Smart Recommendations**: Get tailored advice based on your health profile
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **💾 Local Storage**: Automatically saves your data locally for the current day
- **🎨 Modern UI**: Beautiful, intuitive interface with smooth animations

## 🚀 Getting Started

1. **Open the app**: Simply open `index.html` in your web browser
2. **Search for food**: Type in the search box to find food items
3. **Set quantity**: Adjust the quantity in grams (default: 100g)
4. **Add food**: Click "Add Food" or press Enter
5. **Track progress**: View your nutrition summary and daily goal progress

## 📋 How to Use

### Setting Up Your Profile
1. **Personal Information**: Enter your age, gender, and activity level
2. **Medical Conditions**: Select any applicable conditions:
   - **Diabetes**: Type 1 or Type 2
   - **Obesity**: BMI ≥ 30
   - **Thyroid Issues**: Hypo/Hyperthyroidism
   - **PCOD/PCOS**: Hormonal disorder
   - **Hypertension**: High blood pressure
   - **Heart Disease**: Cardiovascular issues
3. **Update Goals**: Click "Update Nutrition Goals" to personalize your daily targets

### Adding Food Items
1. Start typing in the "Search for food items..." box
2. Select a food from the dropdown suggestions
3. Adjust the quantity in grams
4. Click "Add Food" or press Enter

### Viewing Nutrition Information
- **Nutrition Summary**: See total values for all nutrients
- **Daily Goals Progress**: Visual progress bars showing percentage of personalized daily goals
- **Individual Items**: Each food item shows its contribution to your daily intake
- **Medical Recommendations**: Get personalized advice based on your selected conditions

### Managing Your Food List
- **Remove Items**: Click the ❌ button next to any food item
- **Clear All**: Use the "Clear All" button to remove all items at once
- **Auto-Save**: Your data is automatically saved and will persist for the current day

## 🥗 Food Database

The app includes a comprehensive database with over 60 common foods across categories:

- **Fruits**: Apple, Banana, Orange, Strawberry, Grapes, Avocado, etc.
- **Vegetables**: Broccoli, Spinach, Carrot, Tomato, Bell Pepper, etc.
- **Proteins**: Chicken, Salmon, Eggs, Tofu, Black Beans, Lentils, etc.
- **Grains**: Rice, Quinoa, Oatmeal, Bread, Pasta, etc.
- **Dairy**: Milk, Greek Yogurt, Cheese, Cottage Cheese, etc.
- **Nuts & Seeds**: Almonds, Walnuts, Peanut Butter, Chia Seeds, etc.
- **Oils & Fats**: Olive Oil, Butter, etc.
- **Beverages**: Orange Juice, Coffee, Green Tea, etc.

## 🎯 Daily Goals (Default)

- **Calories**: 2,000 kcal
- **Protein**: 150g
- **Carbohydrates**: 250g
- **Fat**: 65g

*Note: These are general guidelines. Consult with a healthcare professional for personalized nutrition goals.*

## 🏥 Medical Conditions Support

The app provides personalized nutrition recommendations for various medical conditions:

### Supported Conditions

#### 🩺 **Diabetes**
- **Nutrition Adjustments**: Reduced carbs (-20%), increased fiber (+30%), reduced sugar (-50%)
- **Key Recommendations**: Focus on complex carbs, limit simple sugars, regular meal timing
- **Foods to Emphasize**: Leafy greens, whole grains, lean proteins, nuts and seeds
- **Foods to Limit**: Refined carbs, sugary drinks, processed foods

#### ⚖️ **Obesity**
- **Nutrition Adjustments**: Reduced calories (-25%), increased protein (+20%), increased fiber (+40%)
- **Key Recommendations**: Moderate caloric deficit, portion control, meal composition guidance
- **Foods to Emphasize**: Vegetables, lean proteins, high-fiber foods, water-rich foods
- **Weight Loss Goal**: 1-2 pounds per week with sustainable approach

#### 🦋 **Thyroid Issues**
- **Nutrition Adjustments**: Balanced iodine intake, increased selenium (+25%)
- **Key Recommendations**: Moderate iodine, selenium-rich foods, cooked cruciferous vegetables
- **Foods to Emphasize**: Iodized salt, seafood, Brazil nuts, lean meats
- **Special Considerations**: Medication timing with meals

#### 🌸 **PCOD/PCOS**
- **Nutrition Adjustments**: Reduced carbs (-25%), increased protein (+25%), reduced sugar (-60%)
- **Key Recommendations**: Low-glycemic diet, anti-inflammatory foods, frequent small meals
- **Foods to Emphasize**: Low-GI foods, omega-3 rich fish, anti-inflammatory spices
- **Hormonal Balance**: Focus on insulin sensitivity improvement

#### 🫀 **Hypertension**
- **Nutrition Adjustments**: Reduced sodium (-40%), increased potassium (+30%)
- **Key Recommendations**: DASH diet principles, sodium restriction, potassium-rich foods
- **Foods to Emphasize**: Fruits, vegetables, whole grains, low-fat dairy
- **Target**: <130/80 mmHg blood pressure

#### ❤️ **Heart Disease**
- **Nutrition Adjustments**: Reduced saturated fat (-50%), increased omega-3 (+60%)
- **Key Recommendations**: Heart-healthy fats, omega-3 fatty acids, fiber-rich foods
- **Foods to Emphasize**: Fatty fish, olive oil, nuts, whole grains, berries
- **Cholesterol Goal**: LDL <100 mg/dL (or <70 for high risk)

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **JavaScript (ES6+)**: Class-based architecture with modern features
- **Local Storage**: Client-side data persistence
- **Font Awesome**: Icons for better user experience
- **Google Fonts**: Inter font family for clean typography

### Browser Compatibility
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

### File Structure
```
nutrition-calculator/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── app.js             # Main application logic
├── nutrition-data.js  # Food database and search functions
├── medical-profiles.js # Medical conditions and personalized goals
├── launch.sh          # Easy launch script
└── README.md          # Documentation
```

## 🔧 Customization

### Adding New Foods
To add new foods to the database, edit `nutrition-data.js` and add entries to the `nutritionDatabase` object:

```javascript
"food_key": {
    name: "Food Name",
    category: "Category",
    calories: 100,
    protein: 5.0,
    carbs: 20.0,
    fat: 2.0,
    fiber: 3.0,
    sugar: 10.0,
    sodium: 50,
    calcium: 25
}
```

### Modifying Daily Goals
Edit the `dailyGoals` object in the `NutritionCalculator` constructor in `app.js`:

```javascript
this.dailyGoals = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65
};
```

## 📱 Mobile Experience

The app is fully responsive and provides an excellent mobile experience:
- Touch-friendly interface
- Optimized layouts for small screens
- Fast performance on mobile devices
- Offline functionality (after initial load)

## 🔒 Privacy

- All data is stored locally in your browser
- No data is sent to external servers
- Your nutrition information remains private
- Data persists only for the current day by default

## 🤝 Contributing

This is a standalone application. To contribute:
1. Fork the repository
2. Make your changes
3. Test thoroughly across different browsers
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## ⚠️ Disclaimer

This nutrition calculator is for informational purposes only and should not replace professional medical or nutritional advice. Always consult with healthcare professionals for personalized dietary guidance.

---

**Enjoy tracking your nutrition! 🌟**