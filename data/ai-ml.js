module.exports = {
  id: "ai-ml",
  label: "AI & Machine Learning",
  icon: "🧠",
  subtitle: "End-to-End AI Engineering",
  duration: "~16-24 weeks",
  color: "#6c63ff",
  colorRgb: "108,99,255",
  description: "Comprehensive roadmap covering mathematics, machine learning, deep learning, generative AI, MLOps, and production-grade AI systems.",
  phases: [
    {
      id: 1, title: "Foundations of AI", level: "BEGINNER",
      topics: [
        "What is AI, ML, DL, GenAI",
        "AI applications & lifecycle",
        "Types of learning paradigms",
        "Model vs Algorithm vs Data"
      ]
    },
    {
      id: 2, title: "Mathematics for ML", level: "BEGINNER",
      topics: [
        "Linear Algebra (vectors, matrices)",
        "Probability theory",
        "Statistics (mean, variance, distributions)",
        "Calculus (derivatives, gradients)",
        "Optimization basics"
      ]
    },
    {
      id: 3, title: "Python & ML Ecosystem", level: "BEGINNER",
      topics: [
        "NumPy, Pandas",
        "Matplotlib, Seaborn",
        "Scikit-learn",
        "Jupyter Notebook",
        "Data pipelines basics"
      ]
    },
    {
      id: 4, title: "Data Preprocessing & EDA", level: "BEGINNER",
      topics: [
        "Data cleaning",
        "Handling missing values",
        "Feature scaling & normalization",
        "Encoding techniques",
        "Exploratory Data Analysis"
      ]
    },
    {
      id: 5, title: "Supervised Learning - Regression", level: "BEGINNER",
      topics: [
        "Linear & Polynomial Regression",
        "Regularization (Ridge, Lasso)",
        "Evaluation metrics",
        "Bias-Variance tradeoff"
      ]
    },
    {
      id: 6, title: "Supervised Learning - Classification", level: "BEGINNER",
      topics: [
        "Logistic Regression",
        "KNN, Naive Bayes",
        "Decision Trees",
        "SVM",
        "Evaluation metrics (Precision, Recall, ROC)"
      ]
    },
    {
      id: 7, title: "Model Optimization", level: "INTERMEDIATE",
      topics: [
        "Cross-validation",
        "Hyperparameter tuning",
        "Grid/Random Search",
        "Feature selection",
        "Handling imbalance"
      ]
    },
    {
      id: 8, title: "Unsupervised Learning", level: "INTERMEDIATE",
      topics: [
        "Clustering (K-Means, DBSCAN)",
        "Hierarchical clustering",
        "Dimensionality reduction (PCA, t-SNE)",
        "Anomaly detection"
      ]
    },
    {
      id: 9, title: "Ensemble Learning", level: "INTERMEDIATE",
      topics: [
        "Bagging",
        "Boosting",
        "Random Forest",
        "Gradient Boosting",
        "XGBoost, LightGBM"
      ]
    },
    {
      id: 10, title: "Neural Network Fundamentals", level: "INTERMEDIATE",
      topics: [
        "Perceptron & MLP",
        "Activation functions",
        "Loss functions",
        "Backpropagation",
        "Gradient descent variants"
      ]
    },
    {
      id: 11, title: "Deep Learning Frameworks", level: "INTERMEDIATE",
      topics: [
        "TensorFlow",
        "PyTorch",
        "Keras",
        "GPU training basics",
        "Model training workflows"
      ]
    },
    {
      id: 12, title: "Computer Vision", level: "ADVANCED",
      topics: [
        "CNN architecture",
        "Image classification",
        "Object detection (YOLO, RCNN)",
        "Image segmentation",
        "Transfer learning"
      ]
    },
    {
      id: 13, title: "Natural Language Processing", level: "ADVANCED",
      topics: [
        "Text preprocessing",
        "Tokenization",
        "TF-IDF, Word2Vec, GloVe",
        "RNN, LSTM, GRU",
        "Sequence-to-sequence models"
      ]
    },
    {
      id: 14, title: "Transformers & LLMs", level: "ADVANCED",
      topics: [
        "Attention mechanism",
        "Transformer architecture",
        "BERT, GPT",
        "Fine-tuning LLMs",
        "Prompt engineering",
        "Embeddings & vector databases"
      ]
    },
    {
      id: 15, title: "Generative AI", level: "ADVANCED",
      topics: [
        "GANs",
        "Diffusion models",
        "Text-to-image models",
        "Chatbots & agents",
        "RAG (Retrieval Augmented Generation)"
      ]
    },
    {
      id: 16, title: "Reinforcement Learning", level: "ADVANCED",
      topics: [
        "Markov Decision Process",
        "Q-Learning",
        "Deep Q Networks",
        "Policy gradients",
        "Real-world applications"
      ]
    },
    {
      id: 17, title: "MLOps & Deployment", level: "EXPERT",
      topics: [
        "Model deployment (Flask, FastAPI)",
        "Docker & Kubernetes",
        "CI/CD for ML",
        "Model monitoring",
        "A/B testing"
      ]
    },
    {
      id: 18, title: "Data Engineering for ML", level: "EXPERT",
      topics: [
        "ETL pipelines",
        "Data warehousing",
        "Streaming (Kafka)",
        "Feature engineering pipelines",
        "Big data tools (Spark)"
      ]
    },
    {
      id: 19, title: "AI System Design", level: "EXPERT",
      topics: [
        "Scalable ML systems",
        "Latency vs accuracy trade-offs",
        "Online vs batch inference",
        "Feature stores",
        "Distributed training"
      ]
    },
    {
      id: 20, title: "AI Security & Ethics", level: "EXPERT",
      topics: [
        "Bias & fairness",
        "Explainable AI",
        "Adversarial attacks",
        "Privacy (federated learning)",
        "Responsible AI practices"
      ]
    },
    {
      id: 21, title: "Performance Optimization", level: "EXPERT",
      topics: [
        "Model pruning",
        "Quantization",
        "Knowledge distillation",
        "Inference optimization",
        "Hardware acceleration"
      ]
    },
    {
      id: 22, title: "Real-world Projects", level: "EXPERT",
      topics: [
        "Recommendation systems",
        "Fraud detection",
        "Chatbots / AI assistants",
        "Autonomous systems",
        "End-to-end ML pipeline project"
      ]
    }
  ]
};