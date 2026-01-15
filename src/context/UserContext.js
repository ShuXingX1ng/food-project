import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateDailyNutrition } from '../services/nutritionCalculator';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(null);
  const [dailyNutritionGoals, setDailyNutritionGoals] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 从存储中加载用户资料
  useEffect(() => {
    loadUserProfile();
  }, []);

  // 当用户资料改变时，重新计算营养目标
  useEffect(() => {
    if (userProfile) {
      const goals = calculateDailyNutrition(userProfile);
      setDailyNutritionGoals(goals);
    }
  }, [userProfile]);

  const loadUserProfile = async () => {
    try {
      const profileJson = await AsyncStorage.getItem('userProfile');
      if (profileJson) {
        const profile = JSON.parse(profileJson);
        setUserProfile(profile);
      }
    } catch (error) {
      console.error('加载用户资料失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUserProfile = async (profile) => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
      setUserProfile(profile);
    } catch (error) {
      console.error('保存用户资料失败:', error);
    }
  };

  const updateUserProfile = async (updates) => {
    const newProfile = { ...userProfile, ...updates };
    await saveUserProfile(newProfile);
  };

  const clearUserProfile = async () => {
    try {
      await AsyncStorage.removeItem('userProfile');
      setUserProfile(null);
      setDailyNutritionGoals(null);
    } catch (error) {
      console.error('清除用户资料失败:', error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        userProfile,
        dailyNutritionGoals,
        isLoading,
        saveUserProfile,
        updateUserProfile,
        clearUserProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
