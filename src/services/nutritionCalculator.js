import { GOAL_TYPES, ACTIVITY_LEVELS } from '../utils/constants';

/**
 * 营养计算服务
 * 根据用户的身高、体重、性别、年龄和目标计算每日所需营养
 */

/**
 * 计算基础代谢率 (BMR) - 使用 Mifflin-St Jeor 公式
 * @param {number} weight - 体重 (kg)
 * @param {number} height - 身高 (cm)
 * @param {number} age - 年龄
 * @param {string} gender - 性别 ('male' 或 'female')
 * @returns {number} BMR (kcal/day)
 */
export const calculateBMR = (weight, height, age, gender = 'male') => {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

/**
 * 计算每日总能量消耗 (TDEE)
 * @param {number} bmr - 基础代谢率
 * @param {number} activityLevel - 活动水平系数
 * @returns {number} TDEE (kcal/day)
 */
export const calculateTDEE = (bmr, activityLevel = ACTIVITY_LEVELS.MODERATE) => {
  return bmr * activityLevel;
};

/**
 * 根据目标调整卡路里
 * @param {number} tdee - 每日总能量消耗
 * @param {string} goal - 目标类型
 * @returns {number} 调整后的每日卡路里目标
 */
export const adjustCaloriesForGoal = (tdee, goal) => {
  switch (goal) {
    case GOAL_TYPES.LOSE_WEIGHT:
      return tdee - 500; // 减少500卡路里用于减脂
    case GOAL_TYPES.GAIN_MUSCLE:
      return tdee + 300; // 增加300卡路里用于增肌
    case GOAL_TYPES.MAINTAIN:
    default:
      return tdee;
  }
};

/**
 * 计算蛋白质需求
 * @param {number} weight - 体重 (kg)
 * @param {string} goal - 目标类型
 * @returns {number} 每日蛋白质需求 (g)
 */
export const calculateProteinNeeds = (weight, goal) => {
  switch (goal) {
    case GOAL_TYPES.LOSE_WEIGHT:
      return weight * 2.0; // 减脂期间每kg体重2g蛋白质
    case GOAL_TYPES.GAIN_MUSCLE:
      return weight * 2.2; // 增肌期间每kg体重2.2g蛋白质
    case GOAL_TYPES.MAINTAIN:
    default:
      return weight * 1.6; // 维持期间每kg体重1.6g蛋白质
  }
};

/**
 * 计算完整的每日营养需求
 * @param {Object} userProfile - 用户资料
 * @returns {Object} 每日营养需求
 */
export const calculateDailyNutrition = (userProfile) => {
  const {
    weight,
    height,
    age = 30,
    gender = 'male',
    goal,
    activityLevel = ACTIVITY_LEVELS.MODERATE,
  } = userProfile;

  // 计算BMR和TDEE
  const bmr = calculateBMR(weight, height, age, gender);
  const tdee = calculateTDEE(bmr, activityLevel);
  const dailyCalories = adjustCaloriesForGoal(tdee, goal);

  // 计算蛋白质需求
  const protein = calculateProteinNeeds(weight, goal);

  // 蛋白质占20-30%卡路里
  const proteinCalories = protein * 4; // 1g蛋白质 = 4卡路里

  // 脂肪占25-35%卡路里
  const fatPercentage = goal === GOAL_TYPES.LOSE_WEIGHT ? 0.25 : 0.30;
  const fatCalories = dailyCalories * fatPercentage;
  const fat = fatCalories / 9; // 1g脂肪 = 9卡路里

  // 碳水化合物占剩余卡路里
  const carbCalories = dailyCalories - proteinCalories - fatCalories;
  const carbs = carbCalories / 4; // 1g碳水 = 4卡路里

  // 其他营养素建议
  const fiber = 25; // 每日膳食纤维建议25-30g
  const vitaminA = 800; // μg
  const vitaminC = 100; // mg
  const calcium = 1000; // mg
  const iron = gender === 'male' ? 10 : 15; // mg

  return {
    calories: Math.round(dailyCalories),
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat),
    fiber,
    vitaminA,
    vitaminC,
    calcium,
    iron,
  };
};

/**
 * 计算营养素完成百分比
 * @param {number} current - 当前值
 * @param {number} target - 目标值
 * @returns {number} 完成百分比
 */
export const calculateNutritionPercentage = (current, target) => {
  if (target === 0) return 0;
  return Math.round((current / target) * 100);
};

/**
 * 判断营养素摄入是否不足
 * @param {number} current - 当前值
 * @param {number} target - 目标值
 * @param {number} threshold - 阈值百分比 (默认70%)
 * @returns {boolean} 是否不足
 */
export const isNutritionLow = (current, target, threshold = 0.7) => {
  return current < target * threshold;
};
