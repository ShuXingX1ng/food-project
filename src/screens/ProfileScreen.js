import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { useNutrition } from '../context/NutritionContext';
import { GOAL_NAMES } from '../utils/constants';

const ProfileScreen = ({ navigation }) => {
  const { userProfile, dailyNutritionGoals, clearUserProfile } = useUser();
  const { clearTodayFoods } = useNutrition();

  if (!userProfile || !dailyNutritionGoals) {
    return (
      <View style={styles.container}>
        <Text>加载中...</Text>
      </View>
    );
  }

  const handleClearData = () => {
    Alert.alert(
      '清除今日数据',
      '确定要清除今日所有食物记录吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          style: 'destructive',
          onPress: async () => {
            await clearTodayFoods();
            Alert.alert('成功', '已清除今日数据');
          },
        },
      ]
    );
  };

  const handleResetProfile = () => {
    Alert.alert(
      '重置资料',
      '确定要重置所有用户资料吗？这将清除所有数据。',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          style: 'destructive',
          onPress: async () => {
            await clearUserProfile();
            await clearTodayFoods();
            navigation.replace('Onboarding');
          },
        },
      ]
    );
  };

  const calculateBMI = () => {
    const heightInMeters = userProfile.height / 100;
    const bmi = userProfile.weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return '偏瘦';
    if (bmi < 24) return '正常';
    if (bmi < 28) return '超重';
    return '肥胖';
  };

  const bmi = calculateBMI();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>我的资料</Text>
      </View>

      {/* 基本信息 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>基本信息</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>身高</Text>
            <Text style={styles.infoValue}>{userProfile.height} cm</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>体重</Text>
            <Text style={styles.infoValue}>{userProfile.weight} kg</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>年龄</Text>
            <Text style={styles.infoValue}>{userProfile.age} 岁</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>性别</Text>
            <Text style={styles.infoValue}>
              {userProfile.gender === 'male' ? '男' : '女'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>目标</Text>
            <Text style={styles.infoValue}>{GOAL_NAMES[userProfile.goal]}</Text>
          </View>
        </View>
      </View>

      {/* BMI */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>身体指数</Text>
        <View style={styles.card}>
          <View style={styles.bmiContainer}>
            <View>
              <Text style={styles.bmiLabel}>BMI</Text>
              <Text style={styles.bmiValue}>{bmi}</Text>
            </View>
            <View style={styles.bmiCategoryContainer}>
              <Text style={styles.bmiCategory}>{getBMICategory(parseFloat(bmi))}</Text>
            </View>
          </View>
          <Text style={styles.bmiHint}>
            正常范围: 18.5 - 23.9
          </Text>
        </View>
      </View>

      {/* 每日营养目标 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>每日营养目标</Text>
        <View style={styles.card}>
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionLabel}>热量</Text>
            <Text style={styles.nutritionValue}>
              {dailyNutritionGoals.calories} kcal
            </Text>
          </View>
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionLabel}>蛋白质</Text>
            <Text style={styles.nutritionValue}>
              {dailyNutritionGoals.protein} g
            </Text>
          </View>
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionLabel}>碳水化合物</Text>
            <Text style={styles.nutritionValue}>
              {dailyNutritionGoals.carbs} g
            </Text>
          </View>
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionLabel}>脂肪</Text>
            <Text style={styles.nutritionValue}>{dailyNutritionGoals.fat} g</Text>
          </View>
        </View>
      </View>

      {/* 操作按钮 */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.button} onPress={handleClearData}>
          <Text style={styles.buttonText}>清除今日数据</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.dangerButton]}
          onPress={handleResetProfile}
        >
          <Text style={styles.buttonText}>重置用户资料</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  bmiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  bmiLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  bmiValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  bmiCategoryContainer: {
    backgroundColor: '#E8F5E9',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  bmiCategory: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
  },
  bmiHint: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  nutritionLabel: {
    fontSize: 16,
    color: '#666',
  },
  nutritionValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  dangerButton: {
    backgroundColor: '#F44336',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
