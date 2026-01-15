import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NUTRITION_NAMES } from '../utils/constants';

const AssistantCard = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>🎉 营养助手</Text>
        <Text style={styles.goodMessage}>太棒了！您今天的营养摄入很均衡！</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>💡 营养助手</Text>
      <Text style={styles.subtitle}>以下营养素摄入不足，建议补充：</Text>

      {recommendations.map((rec, index) => (
        <View key={index} style={styles.recommendation}>
          <Text style={styles.reason}>{rec.reason}</Text>
          <View style={styles.foodsContainer}>
            {rec.foods.slice(0, 3).map((food, idx) => (
              <View key={idx} style={styles.foodChip}>
                <Text style={styles.foodChipText}>{food.name}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF9E6',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFD54F',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  goodMessage: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
  },
  recommendation: {
    marginBottom: 15,
  },
  reason: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FF9800',
    marginBottom: 8,
  },
  foodsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  foodChip: {
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFD54F',
  },
  foodChipText: {
    fontSize: 13,
    color: '#666',
  },
});

export default AssistantCard;
