import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NUTRITION_NAMES, NUTRITION_UNITS } from '../utils/constants';
import { calculateNutritionPercentage } from '../services/nutritionCalculator';

const NutritionCard = ({ current, target, type }) => {
  const percentage = calculateNutritionPercentage(current, target);
  const isLow = percentage < 70;
  const isHigh = percentage > 100;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{NUTRITION_NAMES[type]}</Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressBar,
              { width: `${Math.min(percentage, 100)}%` },
              isLow && styles.progressBarLow,
              isHigh && styles.progressBarHigh,
            ]}
          />
        </View>
      </View>
      <View style={styles.valuesContainer}>
        <Text style={styles.currentValue}>
          {current.toFixed(1)} {NUTRITION_UNITS[type]}
        </Text>
        <Text style={styles.targetValue}>
          / {target} {NUTRITION_UNITS[type]}
        </Text>
      </View>
      <Text
        style={[
          styles.percentage,
          isLow && styles.percentageLow,
          isHigh && styles.percentageHigh,
        ]}
      >
        {percentage}%
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  progressContainer: {
    marginBottom: 8,
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressBarLow: {
    backgroundColor: '#FF9800',
  },
  progressBarHigh: {
    backgroundColor: '#F44336',
  },
  valuesContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  currentValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  targetValue: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  percentage: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  percentageLow: {
    color: '#FF9800',
  },
  percentageHigh: {
    color: '#F44336',
  },
});

export default NutritionCard;
