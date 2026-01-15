import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateNutritionForWeight } from '../data/foodDatabase';

const NutritionContext = createContext();

export const NutritionProvider = ({ children }) => {
  const [todayFoods, setTodayFoods] = useState([]);
  const [currentNutrition, setCurrentNutrition] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    vitaminA: 0,
    vitaminC: 0,
    calcium: 0,
    iron: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTodayFoods();
  }, []);

  useEffect(() => {
    calculateTotalNutrition();
  }, [todayFoods]);

  const getTodayKey = () => {
    return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  };

  const loadTodayFoods = async () => {
    try {
      const todayKey = getTodayKey();
      const foodsJson = await AsyncStorage.getItem(`foods_${todayKey}`);
      if (foodsJson) {
        setTodayFoods(JSON.parse(foodsJson));
      } else {
        setTodayFoods([]);
      }
    } catch (error) {
      console.error('加载今日食物失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveTodayFoods = async (foods) => {
    try {
      const todayKey = getTodayKey();
      await AsyncStorage.setItem(`foods_${todayKey}`, JSON.stringify(foods));
    } catch (error) {
      console.error('保存今日食物失败:', error);
    }
  };

  const addFood = async (food) => {
    const newFood = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...food,
    };
    const newFoods = [...todayFoods, newFood];
    setTodayFoods(newFoods);
    await saveTodayFoods(newFoods);
  };

  const removeFood = async (foodId) => {
    const newFoods = todayFoods.filter((f) => f.id !== foodId);
    setTodayFoods(newFoods);
    await saveTodayFoods(newFoods);
  };

  const updateFood = async (foodId, updates) => {
    const newFoods = todayFoods.map((f) =>
      f.id === foodId ? { ...f, ...updates } : f
    );
    setTodayFoods(newFoods);
    await saveTodayFoods(newFoods);
  };

  const calculateTotalNutrition = () => {
    const total = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      vitaminA: 0,
      vitaminC: 0,
      calcium: 0,
      iron: 0,
    };

    todayFoods.forEach((food) => {
      if (food.nutrition) {
        Object.keys(total).forEach((key) => {
          total[key] += food.nutrition[key] || 0;
        });
      }
    });

    // 四舍五入到一位小数
    Object.keys(total).forEach((key) => {
      total[key] = Math.round(total[key] * 10) / 10;
    });

    setCurrentNutrition(total);
  };

  const clearTodayFoods = async () => {
    setTodayFoods([]);
    const todayKey = getTodayKey();
    await AsyncStorage.removeItem(`foods_${todayKey}`);
  };

  return (
    <NutritionContext.Provider
      value={{
        todayFoods,
        currentNutrition,
        isLoading,
        addFood,
        removeFood,
        updateFood,
        clearTodayFoods,
      }}
    >
      {children}
    </NutritionContext.Provider>
  );
};

export const useNutrition = () => {
  const context = useContext(NutritionContext);
  if (!context) {
    throw new Error('useNutrition must be used within a NutritionProvider');
  }
  return context;
};
