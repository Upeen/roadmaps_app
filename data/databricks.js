module.exports = {
  id: "databricks",
  label: "Databricks",
  icon: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Databricks_Logo.png",
  category: "DEVELOPMENT",
  subtitle: "Cloud Data Intelligence Platform",
  duration: "~12 weeks",
  color: "#ff3621",
  colorRgb: "255,54,33",
  description: "Unified analytics platform for data engineering, science, and machine learning, built on Apache Spark and Delta Lake.",
  phases: [
    {
      id: 1, title: "Databricks Fundamentals", level: "BEGINNER",
      topics: ["What is Databricks", "History", "Lakehouse architecture", "Data lake vs Warehouse vs Lakehouse"]
    },
    {
      id: 2, title: "Platform Architecture", level: "BEGINNER",
      topics: ["Control Plane vs Data Plane", "Workspace objects", "Managed Spark environment"]
    },
    {
      id: 3, title: "Workspace Features", level: "BEGINNER",
      topics: ["Workspace interface", "Managing folders", "Collaboration features", "Permissions"]
    },
    {
      id: 4, title: "Databricks Clusters", level: "BEGINNER",
      topics: ["Cluster architecture", "All-purpose vs Job clusters", "Autoscaling", "Serverless vs Managed"]
    },
    {
      id: 5, title: "Cluster Configuration", level: "BEGINNER",
      topics: ["Runtime versions", "Node types", "Cluster policies", "Cluster termination"]
    },
    {
      id: 6, title: "Interactive Notebooks", level: "BEGINNER",
      topics: ["Notebook interface", "Magic commands (%sql, %py, %sh)", "Notebook visualization", "Notebook sharing"]
    },
    {
      id: 7, title: "Repositories (Repos)", level: "INTERMEDIATE",
      topics: ["Git integration", "Version control", "Branching & Pull requests", "Repo sync"]
    },
    {
      id: 8, title: "Databricks Jobs", level: "INTERMEDIATE",
      topics: ["Job scheduling", "Workflows", "Task orchestration", "Job monitoring", "Retries"]
    },
    {
      id: 9, title: "Databricks SQL", level: "INTERMEDIATE",
      topics: ["SQL endpoints", "Query editor", "BI integration (Power BI/Tableau)", "SQL performance"]
    },
    {
      id: 10, title: "Delta Lake Basics", level: "INTERMEDIATE",
      topics: ["Delta Lake architecture", "ACID transactions", "Schema enforcement", "Time travel"]
    },
    {
      id: 11, title: "Delta Operations", level: "INTERMEDIATE",
      topics: ["MERGE / UPDATE / DELETE", "UPSERT patterns", "Delta versioning", "Data compaction (OPTIMIZE)"]
    },
    {
      id: 12, title: "Data Engineering", level: "INTERMEDIATE",
      topics: ["ETL pipelines", "Data ingestion", "Batch processing", "Data pipeline automation"]
    },
    {
      id: 13, title: "Structured Streaming", level: "ADVANCED",
      topics: ["Real-time data", "Auto Loader", "Fault-tolerant streaming", "Event-time processing"]
    },
    {
      id: 14, title: "Spark on Databricks", level: "ADVANCED",
      topics: ["Spark DataFrames", "Optimization", "Job execution", "Transformation patterns"]
    },
    {
      id: 15, title: "Machine Learning (ML)", level: "ADVANCED",
      topics: ["ML workflows", "Feature engineering", "Model training", "Evaluating models"]
    },
    {
      id: 16, title: "MLflow Mastery", level: "ADVANCED",
      topics: ["Experiment tracking", "Model versioning", "Model registry", "Model deployment"]
    },
    {
      id: 17, title: "Feature Store", level: "ADVANCED",
      topics: ["Engineering features", "Storing & reuse", "Feature pipelines", "Serving features"]
    },
    {
      id: 18, title: "Unity Catalog", level: "ADVANCED",
      topics: ["Data governance", "Metadata management", "Data lineage", "Catalog management"]
    },
    {
      id: 19, title: "Governance", level: "EXPERT",
      topics: ["Access control (RBAC)", "Security & auditing", "Compliance", "Cross-workspace governance"]
    },
    {
      id: 20, title: "Security", level: "EXPERT",
      topics: ["Authentication & SSO", "Data encryption", "Network security", "Secure clusters"]
    },
    {
      id: 21, title: "Performance Tuning", level: "EXPERT",
      topics: ["Cluster optimization", "Query optimization (ZORDER)", "Caching strategies", "File compaction details"]
    },
    {
      id: 22, title: "Monitoring & UI", level: "EXPERT",
      topics: ["Job monitoring", "Query monitoring", "Log analysis", "Performance metrics"]
    },
    {
      id: 23, title: "Deployment Mode", level: "EXPERT",
      topics: ["Cloud infrastructure", "Deployment automation", "Terraform", "Infrastructure as Code"]
    },
    {
      id: 24, title: "Integrations", level: "EXPERT",
      topics: ["Azure / AWS / GCP integrations", "Data ingestion pipelines", "External data connectors"]
    },
    {
      id: 25, title: "DevOps for Databricks", level: "EXPERT",
      topics: ["CI/CD pipelines", "Automated deployments", "Testing workflows", "Build automation"]
    },
    {
      id: 26, title: "Use Cases", level: "EXPERT",
      topics: ["Large-scale ETL", "Real-time Lakehouse analytics", "Fraud detection", "Recommendation systems", "Log analytics"]
    }
  ]
};
