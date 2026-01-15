import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useUser } from '../context/UserContext';
import { GOAL_TYPES, GOAL_NAMES, ACTIVITY_LEVELS } from '../utils/constants';

const OnboardingScreen = ({ navigation }) => {
  const { saveUserProfile } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: 'male',
    goal: GOAL_TYPES.MAINTAIN,
    activityLevel: ACTIVITY_LEVELS.MODERATE,
  });

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const validateStep1 = () => {
    const { height, weight, age } = formData;
    if (!height || !weight || !age) {
      Alert.alert('提示', '请填写所有信息');
      return false;
    }
    if (
      isNaN(height) ||
      isNaN(weight) ||
      isNaN(age) ||
      height <= 0 ||
      weight <= 0 ||
      age <= 0
    ) {
      Alert.alert('提示', '请输入有效的数值');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) {
        setStep(2);
      }
    }
  };

  const handleComplete = async () => {
    const profile = {
      height: parseFloat(formData.height),
      weight: parseFloat(formData.weight),
      age: parseInt(formData.age),
      gender: formData.gender,
      goal: formData.goal,
      activityLevel: formData.activityLevel,
    };

    await saveUserProfile(profile);
    navigation.replace('Main');
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>欢迎使用营养跟踪器</Text>
      <Text style={styles.subtitle}>请输入你的基本信息</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>身高 (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="例如: 170"
          keyboardType="numeric"
          value={formData.height}
          onChangeText={(text) => updateField('height', text)}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>体重 (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="例如: 65"
          keyboardType="numeric"
          value={formData.weight}
          onChangeText={(text) => updateField('weight', text)}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>年龄</Text>
        <TextInput
          style={styles.input}
          placeholder="例如: 25"
          keyboardType="numeric"
          value={formData.age}
          onChangeText={(text) => updateField('age', text)}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>性别</Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              formData.gender === 'male' && styles.genderButtonActive,
            ]}
            onPress={() => updateField('gender', 'male')}
          >
            <Text
              style={[
                styles.genderButtonText,
                formData.gender === 'male' && styles.genderButtonTextActive,
              ]}
            >
              男
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderButton,
              formData.gender === 'female' && styles.genderButtonActive,
            ]}
            onPress={() => updateField('gender', 'female')}
          >
            <Text
              style={[
                styles.genderButtonText,
                formData.gender === 'female' && styles.genderButtonTextActive,
              ]}
            >
              女
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>下一步</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>你的目标是什么？</Text>
      <Text style={styles.subtitle}>我们会根据你的目标定制营养计划</Text>

      <View style={styles.goalsContainer}>
        {Object.keys(GOAL_TYPES).map((key) => {
          const goalType = GOAL_TYPES[key];
          return (
            <TouchableOpacity
              key={goalType}
              style={[
                styles.goalCard,
                formData.goal === goalType && styles.goalCardActive,
              ]}
              onPress={() => updateField('goal', goalType)}
            >
              <Text
                style={[
                  styles.goalCardText,
                  formData.goal === goalType && styles.goalCardTextActive,
                ]}
              >
                {GOAL_NAMES[goalType]}
              </Text>
              <Text style={styles.goalCardDescription}>
                {goalType === GOAL_TYPES.LOSE_WEIGHT &&
                  '减少体脂，降低卡路里摄入'}
                {goalType === GOAL_TYPES.GAIN_MUSCLE &&
                  '增加肌肉，提高蛋白质摄入'}
                {goalType === GOAL_TYPES.MAINTAIN && '保持当前体重和健康'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>活动水平</Text>
        <View style={styles.activityContainer}>
          <TouchableOpacity
            style={[
              styles.activityButton,
              formData.activityLevel === ACTIVITY_LEVELS.SEDENTARY &&
                styles.activityButtonActive,
            ]}
            onPress={() => updateField('activityLevel', ACTIVITY_LEVELS.SEDENTARY)}
          >
            <Text style={styles.activityButtonText}>久坐</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.activityButton,
              formData.activityLevel === ACTIVITY_LEVELS.LIGHT &&
                styles.activityButtonActive,
            ]}
            onPress={() => updateField('activityLevel', ACTIVITY_LEVELS.LIGHT)}
          >
            <Text style={styles.activityButtonText}>轻度</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.activityButton,
              formData.activityLevel === ACTIVITY_LEVELS.MODERATE &&
                styles.activityButtonActive,
            ]}
            onPress={() => updateField('activityLevel', ACTIVITY_LEVELS.MODERATE)}
          >
            <Text style={styles.activityButtonText}>中度</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.activityButton,
              formData.activityLevel === ACTIVITY_LEVELS.ACTIVE &&
                styles.activityButtonActive,
            ]}
            onPress={() => updateField('activityLevel', ACTIVITY_LEVELS.ACTIVE)}
          >
            <Text style={styles.activityButtonText}>高度</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary]}
          onPress={() => setStep(1)}
        >
          <Text style={styles.buttonSecondaryText}>上一步</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleComplete}>
          <Text style={styles.buttonText}>完成</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {step === 1 ? renderStep1() : renderStep2()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
  },
  stepContainer: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  genderButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  genderButtonActive: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  genderButtonText: {
    fontSize: 16,
    color: '#666',
  },
  genderButtonTextActive: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  goalsContainer: {
    marginBottom: 20,
  },
  goalCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  goalCardActive: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  goalCardText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  goalCardTextActive: {
    color: '#4CAF50',
  },
  goalCardDescription: {
    fontSize: 14,
    color: '#666',
  },
  activityContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  activityButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  activityButtonActive: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  activityButtonText: {
    fontSize: 14,
    color: '#666',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  buttonSecondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  buttonSecondaryText: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;
