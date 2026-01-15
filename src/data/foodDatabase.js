/**
 * 食物营养数据库
 * 每种食物的营养成分基于每100g或标准份量
 */

export const FOOD_DATABASE = {
  // 主食类
  rice: {
    name: '米饭',
    category: '主食',
    standardServing: 150, // 标准份量 (g)
    nutrition: {
      calories: 130,
      protein: 2.7,
      carbs: 28.7,
      fat: 0.3,
      fiber: 0.3,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 10,
      iron: 0.8,
    },
  },
  noodles: {
    name: '面条',
    category: '主食',
    standardServing: 150,
    nutrition: {
      calories: 138,
      protein: 4.5,
      carbs: 27.2,
      fat: 0.6,
      fiber: 1.2,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 18,
      iron: 1.2,
    },
  },
  bread: {
    name: '面包',
    category: '主食',
    standardServing: 50,
    nutrition: {
      calories: 265,
      protein: 8.5,
      carbs: 50.0,
      fat: 3.1,
      fiber: 2.4,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 40,
      iron: 1.5,
    },
  },

  // 蛋白质类
  chicken_breast: {
    name: '鸡胸肉',
    category: '蛋白质',
    standardServing: 100,
    nutrition: {
      calories: 165,
      protein: 31.0,
      carbs: 0,
      fat: 3.6,
      fiber: 0,
      vitaminA: 21,
      vitaminC: 0,
      calcium: 11,
      iron: 1.0,
    },
  },
  beef: {
    name: '牛肉',
    category: '蛋白质',
    standardServing: 100,
    nutrition: {
      calories: 250,
      protein: 26.0,
      carbs: 0,
      fat: 15.0,
      fiber: 0,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 18,
      iron: 2.6,
    },
  },
  fish: {
    name: '鱼肉',
    category: '蛋白质',
    standardServing: 100,
    nutrition: {
      calories: 206,
      protein: 22.0,
      carbs: 0,
      fat: 12.0,
      fiber: 0,
      vitaminA: 54,
      vitaminC: 0,
      calcium: 51,
      iron: 1.0,
    },
  },
  eggs: {
    name: '鸡蛋',
    category: '蛋白质',
    standardServing: 50, // 1个鸡蛋约50g
    nutrition: {
      calories: 155,
      protein: 13.0,
      carbs: 1.1,
      fat: 11.0,
      fiber: 0,
      vitaminA: 160,
      vitaminC: 0,
      calcium: 56,
      iron: 1.8,
    },
  },
  tofu: {
    name: '豆腐',
    category: '蛋白质',
    standardServing: 100,
    nutrition: {
      calories: 76,
      protein: 8.1,
      carbs: 1.9,
      fat: 4.8,
      fiber: 0.4,
      vitaminA: 0,
      vitaminC: 0.2,
      calcium: 164,
      iron: 1.9,
    },
  },

  // 蔬菜类
  broccoli: {
    name: '西兰花',
    category: '蔬菜',
    standardServing: 100,
    nutrition: {
      calories: 34,
      protein: 2.8,
      carbs: 7.0,
      fat: 0.4,
      fiber: 2.6,
      vitaminA: 31,
      vitaminC: 89,
      calcium: 47,
      iron: 0.7,
    },
  },
  spinach: {
    name: '菠菜',
    category: '蔬菜',
    standardServing: 100,
    nutrition: {
      calories: 23,
      protein: 2.9,
      carbs: 3.6,
      fat: 0.4,
      fiber: 2.2,
      vitaminA: 469,
      vitaminC: 28,
      calcium: 99,
      iron: 2.7,
    },
  },
  tomato: {
    name: '番茄',
    category: '蔬菜',
    standardServing: 150,
    nutrition: {
      calories: 18,
      protein: 0.9,
      carbs: 3.9,
      fat: 0.2,
      fiber: 1.2,
      vitaminA: 42,
      vitaminC: 14,
      calcium: 10,
      iron: 0.3,
    },
  },
  carrot: {
    name: '胡萝卜',
    category: '蔬菜',
    standardServing: 100,
    nutrition: {
      calories: 41,
      protein: 0.9,
      carbs: 10.0,
      fat: 0.2,
      fiber: 2.8,
      vitaminA: 835,
      vitaminC: 6,
      calcium: 33,
      iron: 0.3,
    },
  },

  // 水果类
  apple: {
    name: '苹果',
    category: '水果',
    standardServing: 150,
    nutrition: {
      calories: 52,
      protein: 0.3,
      carbs: 14.0,
      fat: 0.2,
      fiber: 2.4,
      vitaminA: 3,
      vitaminC: 5,
      calcium: 6,
      iron: 0.1,
    },
  },
  banana: {
    name: '香蕉',
    category: '水果',
    standardServing: 100,
    nutrition: {
      calories: 89,
      protein: 1.1,
      carbs: 23.0,
      fat: 0.3,
      fiber: 2.6,
      vitaminA: 3,
      vitaminC: 9,
      calcium: 5,
      iron: 0.3,
    },
  },
  orange: {
    name: '橙子',
    category: '水果',
    standardServing: 150,
    nutrition: {
      calories: 47,
      protein: 0.9,
      carbs: 12.0,
      fat: 0.1,
      fiber: 2.4,
      vitaminA: 11,
      vitaminC: 53,
      calcium: 40,
      iron: 0.1,
    },
  },

  // 坚果类
  almonds: {
    name: '杏仁',
    category: '坚果',
    standardServing: 30,
    nutrition: {
      calories: 579,
      protein: 21.0,
      carbs: 22.0,
      fat: 50.0,
      fiber: 12.5,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 269,
      iron: 3.7,
    },
  },

  // 乳制品
  milk: {
    name: '牛奶',
    category: '乳制品',
    standardServing: 250, // ml
    nutrition: {
      calories: 61,
      protein: 3.2,
      carbs: 5.0,
      fat: 3.3,
      fiber: 0,
      vitaminA: 46,
      vitaminC: 0,
      calcium: 113,
      iron: 0.03,
    },
  },
  yogurt: {
    name: '酸奶',
    category: '乳制品',
    standardServing: 150,
    nutrition: {
      calories: 59,
      protein: 3.5,
      carbs: 4.7,
      fat: 3.3,
      fiber: 0,
      vitaminA: 27,
      vitaminC: 0.5,
      calcium: 121,
      iron: 0.05,
    },
  },
};

/**
 * 根据食物ID获取食物信息
 */
export const getFoodById = (foodId) => {
  return FOOD_DATABASE[foodId];
};

/**
 * 计算指定重量的食物营养成分
 */
export const calculateNutritionForWeight = (foodId, weight) => {
  const food = FOOD_DATABASE[foodId];
  if (!food) return null;

  const ratio = weight / 100; // 数据库中营养成分基于100g
  const nutrition = {};

  Object.keys(food.nutrition).forEach((key) => {
    nutrition[key] = Math.round(food.nutrition[key] * ratio * 10) / 10;
  });

  return {
    ...food,
    weight,
    nutrition,
  };
};

/**
 * 搜索食物
 */
export const searchFood = (query) => {
  const results = [];
  Object.keys(FOOD_DATABASE).forEach((key) => {
    const food = FOOD_DATABASE[key];
    if (food.name.includes(query) || food.category.includes(query)) {
      results.push({ id: key, ...food });
    }
  });
  return results;
};

/**
 * 获取所有食物分类
 */
export const getAllCategories = () => {
  const categories = new Set();
  Object.values(FOOD_DATABASE).forEach((food) => {
    categories.add(food.category);
  });
  return Array.from(categories);
};
