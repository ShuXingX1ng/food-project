# 营养照片跟踪器 📸🥗

一个智能的营养跟踪应用，通过拍照识别食物并计算营养成分，帮助用户达成减脂、增肌或保持健康的目标。

## ✨ 主要功能

### 1. 个性化营养计划
- 根据用户的身高、体重、年龄、性别和目标（减脂/增肌/保持）
- 自动计算每日所需的热量和营养素
- 使用科学的 Mifflin-St Jeor 公式计算基础代谢率

### 2. 智能食物识别
- 📷 拍照或从相册选择食物图片
- 🤖 AI 识别食物类型（当前使用模拟数据）
- ⚖️ 自动估算食物重量
- 🎯 提供营养成分详细信息

### 3. 灵活的重量调整
- 系统提供智能估算
- 用户可以轻松调整食物重量或份数
- 实时显示营养成分变化

### 4. 每日营养跟踪
- 实时追踪当天摄入的营养
- 可视化进度条显示各营养素完成度
- 主要营养素：热量、蛋白质、碳水化合物、脂肪
- 微量营养素：膳食纤维、维生素A、维生素C、钙、铁

### 5. 智能营养助手 💡
- 分析当天营养摄入情况
- 智能提示不足的营养素
- 推荐相应的食物补充
- 帮助用户均衡饮食

## 🏗️ 技术架构

### 技术栈
- **框架**: React Native + Expo
- **导航**: React Navigation
- **状态管理**: React Context API
- **数据存储**: AsyncStorage
- **相机功能**: Expo Camera + Expo Image Picker

### 项目结构
```
food-project/
├── App.js                          # 应用入口和导航配置
├── src/
│   ├── screens/                    # 屏幕组件
│   │   ├── OnboardingScreen.js    # 用户注册/设置资料
│   │   ├── HomeScreen.js          # 主页（营养跟踪）
│   │   ├── CameraScreen.js        # 相机拍照
│   │   ├── FoodConfirmScreen.js   # 食物确认与调整
│   │   └── ProfileScreen.js       # 用户资料
│   ├── components/                 # 可复用组件
│   │   ├── NutritionCard.js       # 营养素卡片
│   │   └── AssistantCard.js       # 智能助手卡片
│   ├── context/                    # 全局状态管理
│   │   ├── UserContext.js         # 用户资料状态
│   │   └── NutritionContext.js    # 营养跟踪状态
│   ├── services/                   # 业务逻辑服务
│   │   ├── nutritionCalculator.js # 营养计算
│   │   └── foodRecognition.js     # 食物识别
│   ├── data/                       # 数据
│   │   └── foodDatabase.js        # 食物营养数据库
│   └── utils/                      # 工具函数
│       └── constants.js           # 常量定义
├── package.json
└── app.json
```

## 🚀 快速开始

### 环境要求
- Node.js >= 14
- npm 或 yarn
- Expo CLI

### 安装步骤

1. **克隆项目**
```bash
cd food-project
```

2. **安装依赖**
```bash
npm install
# 或
yarn install
```

3. **启动应用**
```bash
npm start
# 或
expo start
```

4. **在设备上运行**
- iOS: 按 `i` 或在 iOS 模拟器中打开
- Android: 按 `a` 或在 Android 模拟器中打开
- 手机: 扫描二维码在 Expo Go 应用中打开

## 📱 使用指南

### 首次使用

1. **设置个人资料**
   - 输入身高、体重、年龄
   - 选择性别
   - 设定目标（减脂/增肌/保持）
   - 选择活动水平

2. **查看营养目标**
   - 系统自动计算每日所需营养
   - 在首页可以看到所有营养目标

### 添加食物

1. **拍照识别**
   - 点击首页的"📷 拍照添加食物"按钮
   - 拍摄食物照片或从相册选择
   - 系统自动识别食物并估算重量

2. **确认和调整**
   - 查看识别结果和营养信息
   - 调整食物重量（±10g、±50g 或手动输入）
   - 确认添加到今日记录

3. **查看进度**
   - 返回首页查看营养摄入进度
   - 查看智能助手的建议

### 营养助手

智能助手会分析您的营养摄入：
- ✅ 营养均衡：显示鼓励信息
- ⚠️ 营养不足：提示需要补充的营养素
- 💡 食物推荐：建议适合的食物

## 📊 营养计算说明

### 热量计算
- **减脂**: TDEE - 500 kcal
- **增肌**: TDEE + 300 kcal
- **保持**: TDEE

### 蛋白质需求
- **减脂**: 2.0g/kg 体重
- **增肌**: 2.2g/kg 体重
- **保持**: 1.6g/kg 体重

### 营养素分配
- **蛋白质**: 20-30% 总热量
- **脂肪**: 25-35% 总热量
- **碳水化合物**: 剩余热量

## 🗄️ 食物数据库

当前内置以下食物类别：
- **主食类**: 米饭、面条、面包
- **蛋白质**: 鸡胸肉、牛肉、鱼肉、鸡蛋、豆腐
- **蔬菜类**: 西兰花、菠菜、番茄、胡萝卜
- **水果类**: 苹果、香蕉、橙子
- **坚果类**: 杏仁
- **乳制品**: 牛奶、酸奶

每种食物包含完整的营养信息：
- 热量、蛋白质、碳水化合物、脂肪
- 膳食纤维、维生素A、维生素C、钙、铁

## 🔮 未来计划

### 短期目标
- [ ] 集成真实的 AI 图像识别 API（Google Vision、Clarifai 等）
- [ ] 扩展食物数据库（更多食物类型）
- [ ] 添加食物搜索和手动添加功能
- [ ] 历史记录和统计图表

### 长期目标
- [ ] 多语言支持
- [ ] 社交功能（分享、打卡）
- [ ] 自定义食谱管理
- [ ] Apple Health / Google Fit 集成
- [ ] 云同步和备份

## 🛠️ 开发说明

### 添加新食物

在 `src/data/foodDatabase.js` 中添加：

```javascript
newFood: {
  name: '新食物',
  category: '分类',
  standardServing: 100,
  nutrition: {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    vitaminA: 0,
    vitaminC: 0,
    calcium: 0,
    iron: 0,
  },
},
```

### 修改营养计算公式

在 `src/services/nutritionCalculator.js` 中修改相关函数。

### 集成真实 AI API

替换 `src/services/foodRecognition.js` 中的 `recognizeFood` 函数。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，请创建 Issue。

---

**注意**: 当前版本使用模拟的食物识别功能。在生产环境中，需要集成真实的图像识别 API。
