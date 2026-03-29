module.exports = {
  id: "ml",
  label: "ML",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
  category: "DATA SCIENCE",
  subtitle: "Machine Learning Engineering",
  duration: "~24 weeks",
  color: "#9c27b0",
  colorRgb: "156,39,176",
  description: "Advanced machine learning engineering roadmap: from mathematical foundations to scaling deep learning models in production.",
  phases: [
    {
      id: 1, title: "ML Fundamentals", level: "BEGINNER",
      topics: ["What is ML", "AI vs ML vs DL", "Supervised vs Unsupervised vs Reinforcement", "ML Pipeline overview"]
    },
    {
      id: 2, title: "Mathematical Foundations", level: "BEGINNER",
      topics: ["Linear Algebra", "Calculus (Derivatives & Gradients)", "Probability & Statistics", "Information Theory basics"]
    },
    {
      id: 3, title: "Pre-processing & Clean-up", level: "BEGINNER",
      topics: ["Missing data handling", "Outlier detection", "Encoding (One-hot, Label)", "Scaling & Normalization"]
    },
    {
      id: 4, title: "Linear Models", level: "BEGINNER",
      topics: ["Linear Regression", "Logistic Regression", "Gradient Descent (SGD)", "L1 (Lasso) vs L2 (Ridge) Regularization"]
    },
    {
      id: 5, title: "Tree-based Models", level: "BEGINNER",
      topics: ["Decision Trees", "Entropy & Information Gain", "Ensemble Learning basics", "Random Forests"]
    },
    {
      id: 6, title: "Classification & Regression", level: "BEGINNER",
      topics: ["SVM (Support Vector Machines)", "K-Nearest Neighbors (KNN)", "Naive Bayes", "Choosing the right algorithm"]
    },
    {
      id: 7, title: "Model Evaluation", level: "BEGINNER",
      topics: ["Accuracy / Precision / Recall", "F1 Score / AUC-ROC", "RMSE / MAE / R2", "Bias-Variance Tradeoff"]
    },
    {
      id: 8, title: "Advanced Ensemble", level: "INTERMEDIATE",
      topics: ["Bagging (Bootstrap Aggregation)", "Boosting (AdaBoost, Gradient Boosting)", "XGBoost / LightGBM / CatBoost", "Stacking"]
    },
    {
      id: 9, title: "Unsupervised Learning", level: "INTERMEDIATE",
      topics: ["K-Means Clustering", "Hierarchical Clustering", "DBSCAN", "Anomaly detection"]
    },
    {
      id: 10, title: "Dimensionality Reduction", level: "INTERMEDIATE",
      topics: ["PCA (Principal Component Analysis)", "t-SNE", "UMAP", "Feature selection techniques"]
    },
    {
      id: 11, title: "Deep Learning (DL) Intro", level: "INTERMEDIATE",
      topics: ["Perceptrons", "Activation Functions (ReLU, Sigmoid)", "Backpropagation", "Neural Network architecture"]
    },
    {
      id: 12, title: "Deep Learning Frameworks", level: "INTERMEDIATE",
      topics: ["TensorFlow (Keras)", "PyTorch", "JAX basics", "Distributed training concepts"]
    },
    {
      id: 13, title: "Computer Vision (CV)", level: "ADVANCED",
      topics: ["CNNs (Convolutional Neural Networks)", "Image segmentation", "Object detection (YOLO)", "Transfer learning"]
    },
    {
      id: 14, title: "Natural Language (NLP)", level: "ADVANCED",
      topics: ["RNNS & LSTMs", "Word Embeddings", "Transformers (BERT, GPT)", "Attention mechanism"]
    },
    {
      id: 15, title: "Generative Models", level: "ADVANCED",
      topics: ["GANs (Generative Adversarial Networks)", "VAEs", "Diffusion Models", "LLM Fine-tuning (LoRA, QLoRA)"]
    },
    {
      id: 16, title: "Reinforcement Learning (RL)", level: "ADVANCED",
      topics: ["Markov Decision Processes", "Q-Learning", "Deep Q-Networks (DQN)", "Policy Gradients"]
    },
    {
      id: 17, title: "MLOps: Deployment", level: "ADVANCED",
      topics: ["Model serving (Flask/FastAPI)", "Triton Inference Server", "TensorFlow Serving", "Edge AI (TFLite)"]
    },
    {
      id: 18, title: "MLOps: Pipelines", level: "EXPERT",
      topics: ["Feature Stores", "MLflow / Kubeflow", "CI/CD for ML", "Model monitoring & Drift detection"]
    },
    {
      id: 19, title: "Hardware for ML", level: "EXPERT",
      topics: ["GPUs vs TPUs", "CUDA programming intro", "Mixed Precision Training", "Quantization (INT8/FP16)"]
    },
    {
      id: 20, title: "Industry AI Use Cases", level: "EXPERT",
      topics: ["Autonomous driving", "Medical imaging", "FinTech fraud systems", "Recommendation engines at scale"]
    }
  ]
};
