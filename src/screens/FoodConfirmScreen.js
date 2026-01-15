import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useNutrition } from '../context/NutritionContext';
import { calculateNutritionForWeight } from '../data/foodDatabase';
import { NUTRITION_NAMES, NUTRITION_UNITS } from '../utils/constants';

const FoodConfirmScreen = ({ route, navigation }) => {
  const { recognitionResult } = route.params;
  const { addFood } = useNutrition();

  const [weight, setWeight] = useState(recognitionResult.estimatedWeight.toString());
  const [foodData, setFoodData] = useState(null);

  useEffect(() => {
    updateFoodData(recognitionResult.estimatedWeight);
  }, []);

  const updateFoodData = (newWeight) => {
    const data = calculateNutritionForWeight(recognitionResult.foodId, newWeight);
    setFoodData(data);
  };

  const handleWeightChange = (text) => {
    setWeight(text);
    const numWeight = parseFloat(text);
    if (!isNaN(numWeight) && numWeight > 0) {
      updateFoodData(numWeight);
    }
  };

  const adjustWeight = (delta) => {
    const currentWeight = parseFloat(weight) || 0;
    const newWeight = Math.max(10, currentWeight + delta);
    setWeight(newWeight.toString());
    updateFoodData(newWeight);
  };

  const handleConfirm = async () => {
    const numWeight = parseFloat(weight);
    if (isNaN(numWeight) || numWeight <= 0) {
      Alert.alert('提示', '请输入有效的重量');
      return;
    }

    await addFood({
      foodId: recognitionResult.foodId,
      foodName: recognitionResult.foodName,
      category: recognitionResult.category,
      weight: numWeight,
      nutrition: foodData.nutrition,
      imageUri: recognitionResult.imageUri,
    });

    Alert.alert(
      '添加成功',
      `已添加 ${recognitionResult.foodName} (${numWeight}g)`,
      [
        {
          text: '继续拍照',
          onPress: () => navigation.goBack(),
        },
        {
          text: '查看今日营养',
          onPress: () => navigation.navigate('Home'),
        },
      ]
    );
  };

  if (!foodData) {
    return (
      <View style={styles.loadingContainer}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* 食物图片 */}
      {recognitionResult.imageUri && (
        <Image
          source={{ uri: recognitionResult.imageUri }}
          style={styles.foodImage}
        />
      )}

      {/* 食物信息 */}
      <View style={styles.infoCard}>
        <Text style={styles.foodName}>{recognitionResult.foodName}</Text>
        <Text style={styles.category}>{recognitionResult.category}</Text>
        <Text style={styles.confidence}>
          识别置信度: {(recognitionResult.confidence * 100).toFixed(0)}%
        </Text>
      </View>

      {/* 重量调整 */}
      <View style={styles.weightCard}>
        <Text style={styles.sectionTitle}>调整重量</Text>
        <View style={styles.weightControl}>
          <TouchableOpacity
            style={styles.adjustButton}
            onPress={() => adjustWeight(-10)}
          >
            <Text style={styles.adjustButtonText}>-10g</Text>
          </TouchableOpacity>

          <View style={styles.weightInputContainer}>
            <TextInput
              style={styles.weightInput}
              value={weight}
              onChangeText={handleWeightChange}
              keyboardType="numeric"
            />
            <Text style={styles.weightUnit}>g</Text>
          </View>

          <TouchableOpacity
            style={styles.adjustButton}
            onPress={() => adjustWeight(10)}
          >
            <Text style={styles.adjustButtonText}>+10g</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickAdjust}>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => adjustWeight(-50)}
          >
            <Text style={styles.quickButtonText}>-50g</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={() => adjustWeight(50)}
          >
            <Text style={styles.quickButtonText}>+50g</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 营养信息 */}
      <View style={styles.nutritionCard}>
        <Text style={styles.sectionTitle}>营养成分 ({weight}g)</Text>
        <View style={styles.nutritionGrid}>
          {Object.keys(foodData.nutrition).map((key) => (
            <View key={key} style={styles.nutritionItem}>
              <Text style={styles.nutritionLabel}>{NUTRITION_NAMES[key]}</Text>
              <Text style={styles.nutritionValue}>
                {foodData.nutrition[key].toFixed(1)}
                <Text style={styles.nutritionUnit}> {NUTRITION_UNITS[key]}</Text>
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* 确认按钮 */}
      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>确认添加</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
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
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#333',
  },
  foodImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  infoCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  foodName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  category: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 8,
  },
  confidence: {
    fontSize: 14,
    color: '#666',
  },
  weightCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  weightControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  adjustButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  adjustButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  weightInputContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  weightInput: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 80,
    textAlign: 'center',
  },
  weightUnit: {
    fontSize: 20,
    color: '#666',
    marginLeft: 5,
  },
  quickAdjust: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  quickButton: {
    backgroundColor: '#E8F5E9',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  quickButtonText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  nutritionCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  nutritionItem: {
    width: '50%',
    marginBottom: 15,
  },
  nutritionLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  nutritionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  nutritionUnit: {
    fontSize: 12,
    color: '#999',
    fontWeight: 'normal',
  },
  confirmButton: {
    backgroundColor: '#4CAF50',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default FoodConfirmScreen;
