# 🧮 Nutrition Calculator

A modern, responsive web application for tracking daily nutrition intake. Built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **🔍 Food Search**: Search from a comprehensive database of common foods
- **📊 Nutrition Tracking**: Track calories, protein, carbs, fat, fiber, sugar, sodium, and calcium
- **🎯 Daily Goals**: Monitor progress against daily nutrition goals with visual progress bars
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

### Adding Food Items
1. Start typing in the "Search for food items..." box
2. Select a food from the dropdown suggestions
3. Adjust the quantity in grams
4. Click "Add Food" or press Enter

### Viewing Nutrition Information
- **Nutrition Summary**: See total values for all nutrients
- **Daily Goals Progress**: Visual progress bars showing percentage of daily goals
- **Individual Items**: Each food item shows its contribution to your daily intake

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