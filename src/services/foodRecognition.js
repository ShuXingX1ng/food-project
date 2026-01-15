import { FOOD_DATABASE } from '../data/foodDatabase';

/**
 * 食物识别服务
 * 模拟AI图像识别功能，识别照片中的食物
 */

/**
 * 模拟图像识别API
 * 实际应用中，这里应该调用真实的图像识别API（如Google Vision, Clarifai等）
 * @param {string} imageUri - 图片URI
 * @returns {Promise<Object>} 识别结果
 */
export const recognizeFood = async (imageUri) => {
  // 模拟API调用延迟
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 模拟识别结果 - 随机返回一种食物
  const foodKeys = Object.keys(FOOD_DATABASE);
  const randomKey = foodKeys[Math.floor(Math.random() * foodKeys.length)];
  const food = FOOD_DATABASE[randomKey];

  // 估算重量 - 基于标准份量加上一些随机变化
  const estimatedWeight = Math.round(
    food.standardServing * (0.8 + Math.random() * 0.4)
  );

  return {
    success: true,
    foodId: randomKey,
    foodName: food.name,
    category: food.category,
    estimatedWeight,
    confidence: 0.85 + Math.random() * 0.1, // 85-95% 置信度
    imageUri,
  };
};

/**
 * 高级食物识别 - 可以识别多种食物
 * @param {string} imageUri - 图片URI
 * @returns {Promise<Array>} 识别到的多种食物
 */
export const recognizeMultipleFoods = async (imageUri) => {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 模拟识别到1-3种食物
  const numFoods = Math.floor(Math.random() * 3) + 1;
  const foodKeys = Object.keys(FOOD_DATABASE);
  const results = [];

  for (let i = 0; i < numFoods; i++) {
    const randomKey = foodKeys[Math.floor(Math.random() * foodKeys.length)];
    const food = FOOD_DATABASE[randomKey];

    // 避免重复
    if (results.find((r) => r.foodId === randomKey)) {
      continue;
    }

    const estimatedWeight = Math.round(
      food.standardServing * (0.8 + Math.random() * 0.4)
    );

    results.push({
      foodId: randomKey,
      foodName: food.name,
      category: food.category,
      estimatedWeight,
      confidence: 0.75 + Math.random() * 0.2,
    });
  }

  return {
    success: true,
    foods: results,
    imageUri,
  };
};

/**
 * 根据文本描述搜索食物
 * @param {string} description - 食物描述
 * @returns {Array} 匹配的食物列表
 */
export const searchFoodByDescription = (description) => {
  const results = [];
  const query = description.toLowerCase();

  Object.keys(FOOD_DATABASE).forEach((key) => {
    const food = FOOD_DATABASE[key];
    if (
      food.name.toLowerCase().includes(query) ||
      food.category.toLowerCase().includes(query)
    ) {
      results.push({
        foodId: key,
        ...food,
      });
    }
  });

  return results;
};

/**
 * 验证识别结果
 * @param {string} foodId - 食物ID
 * @returns {boolean} 是否有效
 */
export const validateFoodId = (foodId) => {
  return FOOD_DATABASE.hasOwnProperty(foodId);
};

/**
 * 获取食物建议（基于当前营养摄入情况）
 * @param {Object} currentNutrition - 当前营养摄入
 * @param {Object} targetNutrition - 目标营养摄入
 * @returns {Array} 推荐的食物列表
 */
export const getFoodRecommendations = (currentNutrition, targetNutrition) => {
  const recommendations = [];

  // 检查蛋白质是否不足
  if (currentNutrition.protein < targetNutrition.protein * 0.7) {
    recommendations.push({
      reason: '蛋白质摄入不足',
      foods: [
        'chicken_breast',
        'eggs',
        'fish',
        'beef',
        'tofu',
      ].map((id) => ({
        foodId: id,
        ...FOOD_DATABASE[id],
      })),
    });
  }

  // 检查碳水化合物是否不足
  if (currentNutrition.carbs < targetNutrition.carbs * 0.7) {
    recommendations.push({
      reason: '碳水化合物摄入不足',
      foods: [
        'rice',
        'noodles',
        'bread',
        'banana',
      ].map((id) => ({
        foodId: id,
        ...FOOD_DATABASE[id],
      })),
    });
  }

  // 检查维生素C是否不足
  if (currentNutrition.vitaminC < targetNutrition.vitaminC * 0.7) {
    recommendations.push({
      reason: '维生素C摄入不足',
      foods: [
        'orange',
        'broccoli',
        'tomato',
      ].map((id) => ({
        foodId: id,
        ...FOOD_DATABASE[id],
      })),
    });
  }

  // 检查维生素A是否不足
  if (currentNutrition.vitaminA < targetNutrition.vitaminA * 0.7) {
    recommendations.push({
      reason: '维生素A摄入不足',
      foods: [
        'carrot',
        'spinach',
      ].map((id) => ({
        foodId: id,
        ...FOOD_DATABASE[id],
      })),
    });
  }

  // 检查钙是否不足
  if (currentNutrition.calcium < targetNutrition.calcium * 0.7) {
    recommendations.push({
      reason: '钙摄入不足',
      foods: [
        'milk',
        'yogurt',
        'tofu',
      ].map((id) => ({
        foodId: id,
        ...FOOD_DATABASE[id],
      })),
    });
  }

  return recommendations;
};
