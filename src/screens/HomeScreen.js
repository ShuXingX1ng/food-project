import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { useNutrition } from '../context/NutritionContext';
import { getFoodRecommendations } from '../services/foodRecognition';
import { isNutritionLow } from '../services/nutritionCalculator';
import NutritionCard from '../components/NutritionCard';
import AssistantCard from '../components/AssistantCard';
import { NUTRITION_NAMES } from '../utils/constants';

const HomeScreen = ({ navigation }) => {
  const { userProfile, dailyNutritionGoals } = useUser();
  const { todayFoods, currentNutrition, removeFood } = useNutrition();

  // 计算营养建议
  const recommendations = useMemo(() => {
    if (!dailyNutritionGoals) return [];
    return getFoodRecommendations(currentNutrition, dailyNutritionGoals);
  }, [currentNutrition, dailyNutritionGoals]);

  const mainNutrients = ['calories', 'protein', 'carbs', 'fat'];
  const microNutrients = ['fiber', 'vitaminA', 'vitaminC', 'calcium', 'iron'];

  const renderFoodItem = ({ item }) => (
    <View style={styles.foodItem}>
      <View style={styles.foodItemContent}>
        <Text style={styles.foodName}>{item.foodName}</Text>
        <Text style={styles.foodWeight}>{item.weight}g</Text>
        <Text style={styles.foodCalories}>
          {item.nutrition.calories.toFixed(0)} kcal
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => removeFood(item.id)}
      >
        <Text style={styles.deleteButtonText}>删除</Text>
      </TouchableOpacity>
    </View>
  );

  if (!dailyNutritionGoals) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>今日营养</Text>
        <Text style={styles.headerDate}>
          {new Date().toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>

      {/* 营养助手 */}
      <AssistantCard recommendations={recommendations} />

      {/* 主要营养素 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>主要营养素</Text>
        {mainNutrients.map((nutrient) => (
          <NutritionCard
            key={nutrient}
            type={nutrient}
            current={currentNutrition[nutrient]}
            target={dailyNutritionGoals[nutrient]}
          />
        ))}
      </View>

      {/* 微量营养素 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>微量营养素</Text>
        {microNutrients.map((nutrient) => (
          <NutritionCard
            key={nutrient}
            type={nutrient}
            current={currentNutrition[nutrient]}
            target={dailyNutritionGoals[nutrient]}
          />
        ))}
      </View>

      {/* 今日食物记录 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>今日食物 ({todayFoods.length})</Text>
        {todayFoods.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>还没有记录任何食物</Text>
            <Text style={styles.emptySubtext}>点击下方相机按钮开始记录</Text>
          </View>
        ) : (
          <FlatList
            data={todayFoods}
            renderItem={renderFoodItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </View>

      {/* 添加食物按钮 */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Camera')}
      >
        <Text style={styles.addButtonText}>📷 拍照添加食物</Text>
      </TouchableOpacity>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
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
    marginBottom: 5,
  },
  headerDate: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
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
  foodItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  foodItemContent: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  foodWeight: {
    fontSize: 14,
    color: '#666',
  },
  foodCalories: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
    marginTop: 2,
  },
  deleteButton: {
    backgroundColor: '#FF5252',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    backgroundColor: '#fff',
    padding: 40,
    borderRadius: 10,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 15,
    margin: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
