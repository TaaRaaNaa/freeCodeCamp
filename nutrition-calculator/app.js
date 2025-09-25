// Nutrition Calculator App
class NutritionCalculator {
    constructor() {
        this.selectedFoods = [];
        this.userProfile = {
            age: 30,
            gender: 'male',
            activityLevel: 'moderate',
            medicalConditions: []
        };
        this.dailyGoals = {
            calories: 2000,
            protein: 150,
            carbs: 250,
            fat: 65,
            fiber: 25,
            sodium: 2300
        };
        
        this.initializeElements();
        this.bindEvents();
        this.loadSavedData();
        this.updateDisplay();
    }
    
    initializeElements() {
        this.foodSearch = document.getElementById('foodSearch');
        this.searchResults = document.getElementById('searchResults');
        this.quantityInput = document.getElementById('quantity');
        this.addFoodBtn = document.getElementById('addFood');
        this.selectedFoodsContainer = document.getElementById('selectedFoods');
        this.clearAllBtn = document.getElementById('clearAll');
        
        // Nutrition display elements
        this.totalCalories = document.getElementById('totalCalories');
        this.totalProtein = document.getElementById('totalProtein');
        this.totalCarbs = document.getElementById('totalCarbs');
        this.totalFat = document.getElementById('totalFat');
        this.totalFiber = document.getElementById('totalFiber');
        this.totalSugar = document.getElementById('totalSugar');
        this.totalSodium = document.getElementById('totalSodium');
        this.totalCalcium = document.getElementById('totalCalcium');
        
        // Progress elements
        this.caloriesProgress = document.getElementById('caloriesProgress');
        this.proteinProgress = document.getElementById('proteinProgress');
        this.carbsProgress = document.getElementById('carbsProgress');
        this.fatProgress = document.getElementById('fatProgress');
        
        this.caloriesPercent = document.getElementById('caloriesPercent');
        this.proteinPercent = document.getElementById('proteinPercent');
        this.carbsPercent = document.getElementById('carbsPercent');
        this.fatPercent = document.getElementById('fatPercent');
        
        // Goal display elements
        this.caloriesGoal = document.getElementById('caloriesGoal');
        this.proteinGoal = document.getElementById('proteinGoal');
        this.carbsGoal = document.getElementById('carbsGoal');
        this.fatGoal = document.getElementById('fatGoal');
        
        // Medical profile elements
        this.ageInput = document.getElementById('age');
        this.genderSelect = document.getElementById('gender');
        this.activityLevelSelect = document.getElementById('activityLevel');
        this.updateProfileBtn = document.getElementById('updateProfile');
        this.conditionRecommendations = document.getElementById('conditionRecommendations');
        this.recommendationsList = document.getElementById('recommendationsList');
        
        // Medical condition checkboxes
        this.medicalConditionCheckboxes = [
            'diabetes', 'obesity', 'thyroid', 'pcod', 'hypertension', 'heart_disease'
        ].map(id => document.getElementById(id));
    }
    
    bindEvents() {
        // Search functionality
        this.foodSearch.addEventListener('input', (e) => this.handleSearch(e.target.value));
        this.foodSearch.addEventListener('blur', () => {
            // Hide search results after a short delay to allow clicks
            setTimeout(() => this.hideSearchResults(), 200);
        });
        this.foodSearch.addEventListener('focus', () => {
            if (this.foodSearch.value.length >= 2) {
                this.handleSearch(this.foodSearch.value);
            }
        });
        
        // Add food button
        this.addFoodBtn.addEventListener('click', () => this.addSelectedFood());
        
        // Enter key support
        this.foodSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSelectedFood();
            }
        });
        
        this.quantityInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addSelectedFood();
            }
        });
        
        // Clear all button
        this.clearAllBtn.addEventListener('click', () => this.clearAllFoods());
        
        // Medical profile events
        this.updateProfileBtn.addEventListener('click', () => this.updateUserProfile());
        
        // Medical condition checkbox events
        this.medicalConditionCheckboxes.forEach(checkbox => {
            if (checkbox) {
                checkbox.addEventListener('change', () => this.onConditionChange());
            }
        });
    }
    
    handleSearch(query) {
        if (query.length < 2) {
            this.hideSearchResults();
            return;
        }
        
        const results = searchFoods(query);
        this.displaySearchResults(results);
    }
    
    displaySearchResults(results) {
        if (results.length === 0) {
            this.hideSearchResults();
            return;
        }
        
        this.searchResults.innerHTML = '';
        results.forEach(food => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                <div class="food-name">${food.name}</div>
                <div class="food-details">${food.category} • ${food.calories} cal/100g</div>
            `;
            item.addEventListener('click', () => this.selectFood(food));
            this.searchResults.appendChild(item);
        });
        
        this.searchResults.classList.add('show');
    }
    
    hideSearchResults() {
        this.searchResults.classList.remove('show');
    }
    
    selectFood(food) {
        this.foodSearch.value = food.name;
        this.foodSearch.dataset.selectedKey = food.key;
        this.hideSearchResults();
    }
    
    addSelectedFood() {
        const selectedKey = this.foodSearch.dataset.selectedKey;
        const quantity = parseFloat(this.quantityInput.value);
        
        if (!selectedKey || !quantity || quantity <= 0) {
            this.showError('Please select a food item and enter a valid quantity.');
            return;
        }
        
        const foodData = getFoodData(selectedKey);
        if (!foodData) {
            this.showError('Food data not found.');
            return;
        }
        
        const foodItem = {
            id: Date.now(),
            key: selectedKey,
            name: foodData.name,
            category: foodData.category,
            quantity: quantity,
            nutrition: this.calculateNutrition(foodData, quantity)
        };
        
        this.selectedFoods.push(foodItem);
        this.updateDisplay();
        this.saveData();
        this.clearSearch();
        
        // Show success message
        this.showSuccess(`Added ${quantity}g of ${foodData.name}`);
    }
    
    calculateNutrition(foodData, quantity) {
        const factor = quantity / 100; // Convert from per 100g to actual quantity
        
        return {
            calories: Math.round(foodData.calories * factor * 10) / 10,
            protein: Math.round(foodData.protein * factor * 10) / 10,
            carbs: Math.round(foodData.carbs * factor * 10) / 10,
            fat: Math.round(foodData.fat * factor * 10) / 10,
            fiber: Math.round(foodData.fiber * factor * 10) / 10,
            sugar: Math.round(foodData.sugar * factor * 10) / 10,
            sodium: Math.round(foodData.sodium * factor * 10) / 10,
            calcium: Math.round(foodData.calcium * factor * 10) / 10
        };
    }
    
    removeFood(id) {
        this.selectedFoods = this.selectedFoods.filter(food => food.id !== id);
        this.updateDisplay();
        this.saveData();
    }
    
    clearAllFoods() {
        if (this.selectedFoods.length === 0) return;
        
        if (confirm('Are you sure you want to remove all food items?')) {
            this.selectedFoods = [];
            this.updateDisplay();
            this.saveData();
            this.showSuccess('All food items cleared');
        }
    }
    
    clearSearch() {
        this.foodSearch.value = '';
        this.foodSearch.dataset.selectedKey = '';
        this.quantityInput.value = '100';
        this.hideSearchResults();
    }
    
    updateDisplay() {
        this.updateSelectedFoodsDisplay();
        this.updateNutritionSummary();
        this.updateProgressBars();
        this.updateClearButton();
    }
    
    updateSelectedFoodsDisplay() {
        if (this.selectedFoods.length === 0) {
            this.selectedFoodsContainer.innerHTML = '<p class="empty-state">No food items added yet. Start by searching above!</p>';
            return;
        }
        
        this.selectedFoodsContainer.innerHTML = this.selectedFoods.map(food => `
            <div class="food-item">
                <div class="food-info">
                    <div class="food-name">${food.name}</div>
                    <div class="food-details">${food.category} • ${food.quantity}g</div>
                    <div class="food-nutrition">
                        <span>${food.nutrition.calories} cal</span>
                        <span>${food.nutrition.protein}g protein</span>
                        <span>${food.nutrition.carbs}g carbs</span>
                        <span>${food.nutrition.fat}g fat</span>
                    </div>
                </div>
                <button class="btn btn-danger" onclick="nutritionApp.removeFood(${food.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
    
    updateNutritionSummary() {
        const totals = this.calculateTotals();
        
        this.totalCalories.textContent = totals.calories;
        this.totalProtein.textContent = totals.protein;
        this.totalCarbs.textContent = totals.carbs;
        this.totalFat.textContent = totals.fat;
        this.totalFiber.textContent = totals.fiber;
        this.totalSugar.textContent = totals.sugar;
        this.totalSodium.textContent = totals.sodium;
        this.totalCalcium.textContent = totals.calcium;
    }
    
    updateProgressBars() {
        const totals = this.calculateTotals();
        
        const caloriesPercent = Math.min(100, (totals.calories / this.dailyGoals.calories) * 100);
        const proteinPercent = Math.min(100, (totals.protein / this.dailyGoals.protein) * 100);
        const carbsPercent = Math.min(100, (totals.carbs / this.dailyGoals.carbs) * 100);
        const fatPercent = Math.min(100, (totals.fat / this.dailyGoals.fat) * 100);
        
        this.caloriesProgress.style.width = `${caloriesPercent}%`;
        this.proteinProgress.style.width = `${proteinPercent}%`;
        this.carbsProgress.style.width = `${carbsPercent}%`;
        this.fatProgress.style.width = `${fatPercent}%`;
        
        this.caloriesPercent.textContent = Math.round(caloriesPercent);
        this.proteinPercent.textContent = Math.round(proteinPercent);
        this.carbsPercent.textContent = Math.round(carbsPercent);
        this.fatPercent.textContent = Math.round(fatPercent);
        
        // Update goal displays
        if (this.caloriesGoal) this.caloriesGoal.textContent = this.dailyGoals.calories;
        if (this.proteinGoal) this.proteinGoal.textContent = this.dailyGoals.protein;
        if (this.carbsGoal) this.carbsGoal.textContent = this.dailyGoals.carbs;
        if (this.fatGoal) this.fatGoal.textContent = this.dailyGoals.fat;
        
        // Change color based on progress
        this.updateProgressColor(this.caloriesProgress, caloriesPercent);
        this.updateProgressColor(this.proteinProgress, proteinPercent);
        this.updateProgressColor(this.carbsProgress, carbsPercent);
        this.updateProgressColor(this.fatProgress, fatPercent);
    }
    
    updateProgressColor(element, percent) {
        if (percent >= 100) {
            element.style.background = 'linear-gradient(90deg, #dc3545, #c82333)';
        } else if (percent >= 80) {
            element.style.background = 'linear-gradient(90deg, #ffc107, #e0a800)';
        } else {
            element.style.background = 'linear-gradient(90deg, #28a745, #20c997)';
        }
    }
    
    updateClearButton() {
        if (this.selectedFoods.length > 0) {
            this.clearAllBtn.style.display = 'inline-flex';
        } else {
            this.clearAllBtn.style.display = 'none';
        }
    }
    
    calculateTotals() {
        return this.selectedFoods.reduce((totals, food) => {
            totals.calories += food.nutrition.calories;
            totals.protein += food.nutrition.protein;
            totals.carbs += food.nutrition.carbs;
            totals.fat += food.nutrition.fat;
            totals.fiber += food.nutrition.fiber;
            totals.sugar += food.nutrition.sugar;
            totals.sodium += food.nutrition.sodium;
            totals.calcium += food.nutrition.calcium;
            return totals;
        }, {
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
            fiber: 0,
            sugar: 0,
            sodium: 0,
            calcium: 0
        });
    }
    
    updateUserProfile() {
        // Get profile data
        this.userProfile.age = parseInt(this.ageInput.value);
        this.userProfile.gender = this.genderSelect.value;
        this.userProfile.activityLevel = this.activityLevelSelect.value;
        
        // Get selected medical conditions
        this.userProfile.medicalConditions = this.medicalConditionCheckboxes
            .filter(checkbox => checkbox && checkbox.checked)
            .map(checkbox => checkbox.value);
        
        // Calculate personalized goals
        this.dailyGoals = calculatePersonalizedGoals(this.userProfile, this.userProfile.medicalConditions);
        
        // Update recommendations
        this.updateRecommendations();
        
        // Update display
        this.updateDisplay();
        this.saveData();
        
        this.showSuccess('Nutrition goals updated based on your profile!');
    }
    
    onConditionChange() {
        // Update recommendations in real-time when conditions change
        const selectedConditions = this.medicalConditionCheckboxes
            .filter(checkbox => checkbox && checkbox.checked)
            .map(checkbox => checkbox.value);
        
        if (selectedConditions.length > 0) {
            this.updateRecommendations(selectedConditions);
        } else {
            this.conditionRecommendations.style.display = 'none';
        }
    }
    
    updateRecommendations(conditions = null) {
        const selectedConditions = conditions || this.userProfile.medicalConditions;
        
        if (selectedConditions.length === 0) {
            this.conditionRecommendations.style.display = 'none';
            return;
        }
        
        const recommendations = getConditionRecommendations(selectedConditions);
        const foodRecs = getFoodRecommendations(selectedConditions);
        
        let html = '';
        
        // Add general recommendations
        recommendations.forEach(rec => {
            html += `
                <div class="recommendation-item">
                    <div class="recommendation-icon ${rec.type}">
                        <i class="fas fa-${rec.type === 'warning' ? 'exclamation-triangle' : 
                                           rec.type === 'success' ? 'check' : 'info-circle'}"></i>
                    </div>
                    <div class="recommendation-content">
                        <div class="recommendation-title">${rec.title}</div>
                        <div class="recommendation-text">${rec.text}</div>
                        <small style="color: #6c757d; font-style: italic;">For: ${rec.condition}</small>
                    </div>
                </div>
            `;
        });
        
        // Add food recommendations
        if (foodRecs.encouraged.length > 0) {
            html += `
                <div class="recommendation-item">
                    <div class="recommendation-icon success">
                        <i class="fas fa-thumbs-up"></i>
                    </div>
                    <div class="recommendation-content">
                        <div class="recommendation-title">Encouraged Foods</div>
                        <div class="recommendation-text">${foodRecs.encouraged.join(', ')}</div>
                    </div>
                </div>
            `;
        }
        
        if (foodRecs.limited.length > 0) {
            html += `
                <div class="recommendation-item">
                    <div class="recommendation-icon warning">
                        <i class="fas fa-exclamation"></i>
                    </div>
                    <div class="recommendation-content">
                        <div class="recommendation-title">Foods to Limit</div>
                        <div class="recommendation-text">${foodRecs.limited.join(', ')}</div>
                    </div>
                </div>
            `;
        }
        
        if (foodRecs.avoided.length > 0) {
            html += `
                <div class="recommendation-item">
                    <div class="recommendation-icon warning">
                        <i class="fas fa-ban"></i>
                    </div>
                    <div class="recommendation-content">
                        <div class="recommendation-title">Foods to Avoid</div>
                        <div class="recommendation-text">${foodRecs.avoided.join(', ')}</div>
                    </div>
                </div>
            `;
        }
        
        this.recommendationsList.innerHTML = html;
        this.conditionRecommendations.style.display = 'block';
    }
    
    loadUserProfile() {
        // Set form values from saved profile
        if (this.ageInput) this.ageInput.value = this.userProfile.age;
        if (this.genderSelect) this.genderSelect.value = this.userProfile.gender;
        if (this.activityLevelSelect) this.activityLevelSelect.value = this.userProfile.activityLevel;
        
        // Set medical condition checkboxes
        this.medicalConditionCheckboxes.forEach(checkbox => {
            if (checkbox) {
                checkbox.checked = this.userProfile.medicalConditions.includes(checkbox.value);
            }
        });
        
        // Update recommendations if conditions are selected
        if (this.userProfile.medicalConditions.length > 0) {
            this.updateRecommendations();
        }
    }
    
    saveData() {
        try {
            localStorage.setItem('nutritionCalculatorData', JSON.stringify({
                selectedFoods: this.selectedFoods,
                dailyGoals: this.dailyGoals,
                userProfile: this.userProfile,
                lastUpdated: new Date().toISOString()
            }));
        } catch (error) {
            console.warn('Could not save data to localStorage:', error);
        }
    }
    
    loadSavedData() {
        try {
            const savedData = localStorage.getItem('nutritionCalculatorData');
            if (savedData) {
                const data = JSON.parse(savedData);
                
                // Check if data is from today (optional - you might want to persist longer)
                const lastUpdated = new Date(data.lastUpdated);
                const today = new Date();
                const isToday = lastUpdated.toDateString() === today.toDateString();
                
                if (isToday && data.selectedFoods) {
                    this.selectedFoods = data.selectedFoods;
                }
                
                if (data.dailyGoals) {
                    this.dailyGoals = { ...this.dailyGoals, ...data.dailyGoals };
                }
                
                if (data.userProfile) {
                    this.userProfile = { ...this.userProfile, ...data.userProfile };
                    // Load profile data into form elements
                    setTimeout(() => this.loadUserProfile(), 100);
                }
            }
        } catch (error) {
            console.warn('Could not load saved data:', error);
        }
    }
    
    showSuccess(message) {
        this.showNotification(message, 'success');
    }
    
    showError(message) {
        this.showNotification(message, 'error');
    }
    
    showNotification(message, type) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : '#dc3545'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
}

// Add notification animations to the page
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when the page loads
let nutritionApp;
document.addEventListener('DOMContentLoaded', () => {
    nutritionApp = new NutritionCalculator();
});

// Export for global access (for onclick handlers)
window.nutritionApp = nutritionApp;