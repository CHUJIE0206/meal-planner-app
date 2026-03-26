// 食物营养数据库
const foodDatabase = [
    { name: '鸡蛋', calories: 155, protein: 13.3, carbs: 1.1, fat: 11.1, category: 'other' },
    { name: '牛奶', calories: 54, protein: 3.0, carbs: 4.8, fat: 3.2, category: 'dairy' },
    { name: '酸奶', calories: 72, protein: 3.5, carbs: 4.7, fat: 4.5, category: 'dairy' },
    { name: '燕麦', calories: 389, protein: 16.9, carbs: 66.3, fat: 6.9, category: 'grain' },
    { name: '全麦面包', calories: 247, protein: 13.0, carbs: 41.0, fat: 3.4, category: 'grain' },
    { name: '米饭', calories: 130, protein: 2.7, carbs: 28.0, fat: 0.3, category: 'grain' },
    { name: '藜麦', calories: 368, protein: 14.1, carbs: 64.2, fat: 6.1, category: 'grain' },
    { name: '鸡胸肉', calories: 165, protein: 31.0, carbs: 0, fat: 3.6, category: 'meat' },
    { name: '牛肉', calories: 250, protein: 26.0, carbs: 0, fat: 15.0, category: 'meat' },
    { name: '三文鱼', calories: 208, protein: 20.0, carbs: 0, fat: 13.0, category: 'meat' },
    { name: '虾', calories: 85, protein: 20.0, carbs: 0, fat: 1.0, category: 'meat' },
    { name: '豆腐', calories: 76, protein: 8.1, carbs: 1.9, fat: 4.8, category: 'other' },
    { name: '西兰花', calories: 34, protein: 2.8, carbs: 7.0, fat: 0.4, category: 'vegetable' },
    { name: '菠菜', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, category: 'vegetable' },
    { name: '胡萝卜', calories: 41, protein: 0.9, carbs: 10.0, fat: 0.2, category: 'vegetable' },
    { name: '番茄', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, category: 'vegetable' },
    { name: '黄瓜', calories: 16, protein: 0.7, carbs: 3.6, fat: 0.1, category: 'vegetable' },
    { name: '生菜', calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, category: 'vegetable' },
    { name: '苹果', calories: 52, protein: 0.3, carbs: 14.0, fat: 0.2, category: 'fruit' },
    { name: '香蕉', calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, category: 'fruit' },
    { name: '橙子', calories: 47, protein: 0.9, carbs: 12.0, fat: 0.1, category: 'fruit' },
    { name: '蓝莓', calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, category: 'fruit' },
    { name: '草莓', calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, category: 'fruit' },
    { name: '牛油果', calories: 160, protein: 2.0, carbs: 8.5, fat: 14.7, category: 'fruit' },
    { name: '红薯', calories: 86, protein: 1.6, carbs: 20.0, fat: 0.1, category: 'vegetable' },
    { name: '玉米', calories: 86, protein: 3.3, carbs: 18.7, fat: 1.4, category: 'grain' },
    { name: '芦笋', calories: 20, protein: 2.2, carbs: 3.9, fat: 0.1, category: 'vegetable' },
    { name: '蘑菇', calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3, category: 'vegetable' },
    { name: '核桃', calories: 654, protein: 15.2, carbs: 13.7, fat: 65.2, category: 'other' },
    { name: '杏仁', calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9, category: 'other' },
    { name: '花生', calories: 567, protein: 25.8, carbs: 16.1, fat: 49.2, category: 'other' },
    { name: '酸奶(低脂)', calories: 56, protein: 5.3, carbs: 5.7, fat: 0.4, category: 'dairy' },
    { name: '奶酪', calories: 402, protein: 25.0, carbs: 1.3, fat: 33.1, category: 'dairy' },
    { name: '猪排', calories: 242, protein: 26.5, carbs: 0, fat: 14.0, category: 'meat' },
    { name: '羊肉', calories: 294, protein: 25.0, carbs: 0, fat: 21.0, category: 'meat' },
    { name: '金枪鱼', calories: 132, protein: 28.0, carbs: 0, fat: 1.0, category: 'meat' },
];

// 全局变量
let currentMeal = 'breakfast';
let selectedFoods = [];
let dailyNutrition = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
};

// 食谱模板
const mealTemplates = {
    breakfast: [
        {
            name: '营养早餐A',
            foods: [
                { name: '鸡蛋', amount: '2个' },
                { name: '燕麦', amount: '50g' },
                { name: '牛奶', amount: '250ml' },
                { name: '苹果', amount: '1个' }
            ]
        },
        {
            name: '活力早餐B',
            foods: [
                { name: '全麦面包', amount: '2片' },
                { name: '酸奶', amount: '200g' },
                { name: '香蕉', amount: '1根' },
                { name: '杏仁', amount: '10g' }
            ]
        },
        {
            name: '快手早餐C',
            foods: [
                { name: '豆腐', amount: '100g' },
                { name: '米饭', amount: '50g' },
                { name: '牛奶', amount: '250ml' },
                { name: '草莓', amount: '100g' }
            ]
        }
    ],
    lunch: [
        {
            name: '均衡午餐A',
            foods: [
                { name: '鸡胸肉', amount: '150g' },
                { name: '米饭', amount: '100g' },
                { name: '西兰花', amount: '200g' },
                { name: '胡萝卜', amount: '100g' }
            ]
        },
        {
            name: '海鲜午餐B',
            foods: [
                { name: '三文鱼', amount: '120g' },
                { name: '藜麦', amount: '80g' },
                { name: '芦笋', amount: '150g' },
                { name: '番茄', amount: '1个' }
            ]
        },
        {
            name: '家常午餐C',
            foods: [
                { name: '牛肉', amount: '120g' },
                { name: '米饭', amount: '100g' },
                { name: '菠菜', amount: '200g' },
                { name: '胡萝卜', amount: '100g' }
            ]
        }
    ],
    dinner: [
        {
            name: '轻食晚餐A',
            foods: [
                { name: '虾', amount: '150g' },
                { name: '藜麦', amount: '60g' },
                { name: '生菜', amount: '200g' },
                { name: '黄瓜', amount: '1根' }
            ]
        },
        {
            name: '清淡晚餐B',
            foods: [
                { name: '鸡胸肉', amount: '100g' },
                { name: '红薯', amount: '100g' },
                { name: '西兰花', amount: '150g' },
                { name: '蘑菇', amount: '100g' }
            ]
        },
        {
            name: '健康晚餐C',
            foods: [
                { name: '金枪鱼', amount: '120g' },
                { name: '玉米', amount: '80g' },
                { name: '芦笋', amount: '150g' },
                { name: '番茄', amount: '1个' }
            ]
        }
    ]
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderFoodList(foodDatabase);
    setupEventListeners();
});

// 设置事件监听
function setupEventListeners() {
    // 计算营养需求
    document.getElementById('calculateBtn').addEventListener('click', calculateNutrition);

    // 餐食标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentMeal = e.target.dataset.meal;
            generateMeal(currentMeal);
        });
    });

    // 生成新搭配方案
    document.getElementById('generateMealsBtn').addEventListener('click', () => {
        generateMeal(currentMeal);
    });

    // 食物搜索
    document.getElementById('foodSearch').addEventListener('input', filterFoods);

    // 食物分类筛选
    document.getElementById('foodCategory').addEventListener('change', filterFoods);

    // 清空选择
    document.getElementById('clearSelectionBtn').addEventListener('click', clearSelection);
}

// 计算营养需求
function calculateNutrition() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activity = parseFloat(document.getElementById('activity').value);
    const goal = document.getElementById('goal').value;

    if (!age || !gender || !weight || !height || !activity || !goal) {
        alert('请填写完整的个人信息');
        return;
    }

    // 计算BMR (基础代谢率)
    let bmr;
    if (gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    // 计算每日热量需求
    let calories = bmr * activity;

    // 根据目标调整热量
    if (goal === 'lose') {
        calories -= 500;
    } else if (goal === 'gain') {
        calories += 500;
    }

    // 计算三大营养素
    let proteinRatio, carbsRatio, fatRatio;
    if (goal === 'lose') {
        proteinRatio = 0.40;
        carbsRatio = 0.35;
        fatRatio = 0.25;
    } else if (goal === 'gain') {
        proteinRatio = 0.30;
        carbsRatio = 0.45;
        fatRatio = 0.25;
    } else {
        proteinRatio = 0.30;
        carbsRatio = 0.40;
        fatRatio = 0.30;
    }

    const protein = (calories * proteinRatio) / 4;
    const carbs = (calories * carbsRatio) / 4;
    const fat = (calories * fatRatio) / 9;

    // 更新显示
    dailyNutrition = {
        calories: Math.round(calories),
        protein: Math.round(protein),
        carbs: Math.round(carbs),
        fat: Math.round(fat)
    };

    document.getElementById('calories').textContent = dailyNutrition.calories;
    document.getElementById('protein').textContent = dailyNutrition.protein + 'g';
    document.getElementById('carbs').textContent = dailyNutrition.carbs + 'g';
    document.getElementById('fat').textContent = dailyNutrition.fat + 'g';

    // 显示相关区域
    document.getElementById('nutritionSummary').style.display = 'block';
    document.getElementById('mealSection').style.display = 'block';
    document.getElementById('customMeal').style.display = 'block';

    // 生成初始餐食
    generateMeal('breakfast');
}

// 生成餐食
function generateMeal(mealType) {
    const templates = mealTemplates[mealType];
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

    let html = '';
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    randomTemplate.foods.forEach(food => {
        const foodData = foodDatabase.find(f => f.name === food.name);
        if (foodData) {
            const amount = parseInt(food.amount) || 100;
            const multiplier = amount / 100;
            totalCalories += foodData.calories * multiplier;
            totalProtein += foodData.protein * multiplier;
            totalCarbs += foodData.carbs * multiplier;
            totalFat += foodData.fat * multiplier;
        }
    });

    html += `
        <div class="meal-item">
            <h3>${randomTemplate.name}</h3>
            ${randomTemplate.foods.map(food => `
                <p>• ${food.name} - ${food.amount}</p>
            `).join('')}
            <div class="meal-nutrition">
                <span>热量: ${Math.round(totalCalories)} kcal</span>
                <span>蛋白质: ${totalProtein.toFixed(1)}g</span>
                <span>碳水: ${totalCarbs.toFixed(1)}g</span>
                <span>脂肪: ${totalFat.toFixed(1)}g</span>
            </div>
        </div>
    `;

    document.getElementById('mealContent').innerHTML = html;
}

// 渲染食物列表
function renderFoodList(foods) {
    const foodList = document.getElementById('foodList');
    const categoryNames = {
        vegetable: '蔬菜类',
        fruit: '水果类',
        meat: '肉类',
        grain: '谷物类',
        dairy: '乳制品',
        other: '其他'
    };

    foodList.innerHTML = foods.map(food => `
        <div class="food-item" onclick="addToSelection('${food.name}')">
            <span class="food-category">${categoryNames[food.category]}</span>
            <h4>${food.name}</h4>
            <div class="food-nutrition">
                <span>热量: ${food.calories} kcal/100g</span>
                <span>蛋白质: ${food.protein}g</span>
                <span>碳水: ${food.carbs}g</span>
                <span>脂肪: ${food.fat}g</span>
            </div>
        </div>
    `).join('');
}

// 筛选食物
function filterFoods() {
    const searchTerm = document.getElementById('foodSearch').value.toLowerCase();
    const category = document.getElementById('foodCategory').value;

    let filtered = foodDatabase;

    if (searchTerm) {
        filtered = filtered.filter(food =>
            food.name.toLowerCase().includes(searchTerm)
        );
    }

    if (category) {
        filtered = filtered.filter(food => food.category === category);
    }

    renderFoodList(filtered);
}

// 添加到选择
function addToSelection(foodName) {
    const food = foodDatabase.find(f => f.name === foodName);
    if (food && !selectedFoods.find(f => f.name === foodName)) {
        selectedFoods.push({
            ...food,
            amount: 100
        });
        updateSelectedList();
    }
}

// 更新已选食物列表
function updateSelectedList() {
    const selectedList = document.getElementById('selectedList');

    if (selectedFoods.length === 0) {
        selectedList.innerHTML = '<p class="empty-message">暂无选择</p>';
        updateTotalNutrition();
        return;
    }

    selectedList.innerHTML = selectedFoods.map((food, index) => `
        <div class="selected-item">
            <div class="selected-item-info">
                <strong>${food.name}</strong>
                <span style="margin-left: 10px;">${food.amount}g</span>
            </div>
            <button class="selected-item-remove" onclick="removeFromSelection(${index})">删除</button>
        </div>
    `).join('');

    updateTotalNutrition();
}

// 从选择中移除
function removeFromSelection(index) {
    selectedFoods.splice(index, 1);
    updateSelectedList();
}

// 清空选择
function clearSelection() {
    selectedFoods = [];
    updateSelectedList();
}

// 更新总营养
function updateTotalNutrition() {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    selectedFoods.forEach(food => {
        const multiplier = food.amount / 100;
        totalCalories += food.calories * multiplier;
        totalProtein += food.protein * multiplier;
        totalCarbs += food.carbs * multiplier;
        totalFat += food.fat * multiplier;
    });

    document.getElementById('totalCalories').textContent = Math.round(totalCalories);
    document.getElementById('totalProtein').textContent = totalProtein.toFixed(1);
    document.getElementById('totalCarbs').textContent = totalCarbs.toFixed(1);
    document.getElementById('totalFat').textContent = totalFat.toFixed(1);
}
