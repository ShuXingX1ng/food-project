// 营养成分常量
export const NUTRITION_TYPES = {
  CALORIES: 'calories',
  PROTEIN: 'protein',
  CARBS: 'carbs',
  FAT: 'fat',
  FIBER: 'fiber',
  VITAMIN_A: 'vitaminA',
  VITAMIN_C: 'vitaminC',
  CALCIUM: 'calcium',
  IRON: 'iron',
};

// 用户目标类型
export const GOAL_TYPES = {
  LOSE_WEIGHT: 'lose_weight',
  GAIN_MUSCLE: 'gain_muscle',
  MAINTAIN: 'maintain',
};

// 目标显示名称
export const GOAL_NAMES = {
  [GOAL_TYPES.LOSE_WEIGHT]: '减脂',
  [GOAL_TYPES.GAIN_MUSCLE]: '增肌',
  [GOAL_TYPES.MAINTAIN]: '保持',
};

// 活动水平
export const ACTIVITY_LEVELS = {
  SEDENTARY: 1.2,      // 久坐
  LIGHT: 1.375,        // 轻度活动
  MODERATE: 1.55,      // 中度活动
  ACTIVE: 1.725,       // 高度活动
  VERY_ACTIVE: 1.9,    // 极高活动
};

// 营养成分单位
export const NUTRITION_UNITS = {
  calories: 'kcal',
  protein: 'g',
  carbs: 'g',
  fat: 'g',
  fiber: 'g',
  vitaminA: 'μg',
  vitaminC: 'mg',
  calcium: 'mg',
  iron: 'mg',
};

// 营养成分中文名称
export const NUTRITION_NAMES = {
  calories: '热量',
  protein: '蛋白质',
  carbs: '碳水化合物',
  fat: '脂肪',
  fiber: '膳食纤维',
  vitaminA: '维生素A',
  vitaminC: '维生素C',
  calcium: '钙',
  iron: '铁',
};
