module.exports = {
  id: "airflow",
  label: "Apache Airflow",
  icon: "🌬️",
  subtitle: "Production-Grade Workflow Orchestration",
  duration: "~10-16 weeks",
  color: "#017CEE",
  colorRgb: "1,124,238",
  description: "Deep-dive roadmap covering Airflow internals, DAG engineering, distributed execution, observability, and enterprise-scale data orchestration.",
  phases: [
    {
      id: 1, title: "Introduction to Orchestration", level: "BEGINNER",
      topics: [
        "What is workflow orchestration",
        "ETL vs ELT vs Reverse ETL",
        "Batch vs streaming pipelines",
        "Airflow vs cron vs Prefect vs Dagster",
        "Airflow use cases in industry"
      ]
    },
    {
      id: 2, title: "Airflow Architecture Deep Dive", level: "BEGINNER",
      topics: [
        "Scheduler, Webserver, Executor",
        "Metadata database",
        "DAG parsing lifecycle",
        "Task lifecycle states",
        "Airflow components interaction"
      ]
    },
    {
      id: 3, title: "Setup & Environment", level: "BEGINNER",
      topics: [
        "Local installation (pip/venv)",
        "Docker-based Airflow setup",
        "Docker Compose setup",
        "Environment variables & configs",
        "Airflow CLI basics"
      ]
    },
    {
      id: 4, title: "DAG Fundamentals", level: "BEGINNER",
      topics: [
        "DAG definition in Python",
        "Tasks & dependencies",
        "start_date, schedule_interval",
        "Catchup & backfill",
        "Retries, SLA, timeouts"
      ]
    },
    {
      id: 5, title: "Operators & TaskFlow API", level: "BEGINNER",
      topics: [
        "PythonOperator, BashOperator",
        "EmptyOperator (Dummy)",
        "TaskFlow API (@task)",
        "Decorators vs classic operators",
        "Custom operator basics"
      ]
    },
    {
      id: 6, title: "Scheduling & Time Concepts", level: "INTERMEDIATE",
      topics: [
        "Cron expressions",
        "Execution date vs run date",
        "Data intervals",
        "Timezones in Airflow",
        "Scheduling pitfalls"
      ]
    },
    {
      id: 7, title: "Data Passing & XComs", level: "INTERMEDIATE",
      topics: [
        "XCom fundamentals",
        "Push & pull patterns",
        "Serialization limits",
        "Custom XCom backend",
        "When NOT to use XCom"
      ]
    },
    {
      id: 8, title: "Hooks, Connections & Secrets", level: "INTERMEDIATE",
      topics: [
        "Connections & connection types",
        "Hooks (S3, Postgres, HTTP)",
        "Secrets backend (Vault, AWS)",
        "Environment-based configs",
        "Secure credential handling"
      ]
    },
    {
      id: 9, title: "Sensors & Event-driven Pipelines", level: "INTERMEDIATE",
      topics: [
        "TimeSensor, FileSensor",
        "ExternalTaskSensor",
        "Deferrable operators",
        "Event-driven DAGs",
        "Async task execution"
      ]
    },
    {
      id: 10, title: "DAG Design Patterns", level: "INTERMEDIATE",
      topics: [
        "Idempotent pipelines",
        "Atomic tasks",
        "Task grouping",
        "Reusable DAG patterns",
        "Dynamic DAG generation"
      ]
    },
    {
      id: 11, title: "Advanced DAG Features", level: "ADVANCED",
      topics: [
        "Branching & conditional logic",
        "Trigger rules",
        "Dynamic task mapping",
        "SubDAGs vs TaskGroups",
        "Partial DAG runs"
      ]
    },
    {
      id: 12, title: "Testing & Debugging", level: "ADVANCED",
      topics: [
        "Unit testing DAGs",
        "airflow test CLI",
        "Mocking operators",
        "Debugging failures",
        "Local vs production debugging"
      ]
    },
    {
      id: 13, title: "Monitoring & Observability", level: "ADVANCED",
      topics: [
        "Airflow UI deep dive",
        "Logs & log aggregation",
        "Metrics (Prometheus, StatsD)",
        "Alerting (Email, Slack, PagerDuty)",
        "SLA monitoring"
      ]
    },
    {
      id: 14, title: "Executors & Scaling", level: "ADVANCED",
      topics: [
        "Sequential vs Local executor",
        "CeleryExecutor",
        "KubernetesExecutor",
        "Worker scaling",
        "Queue & concurrency control"
      ]
    },
    {
      id: 15, title: "Performance Optimization", level: "ADVANCED",
      topics: [
        "Scheduler tuning",
        "DAG parsing performance",
        "Parallelism & concurrency",
        "Resource management",
        "Reducing bottlenecks"
      ]
    },
    {
      id: 16, title: "Airflow with Cloud", level: "ADVANCED",
      topics: [
        "AWS MWAA",
        "GCP Cloud Composer",
        "Azure Data Factory + Airflow",
        "Cloud storage integrations",
        "IAM & networking"
      ]
    },
    {
      id: 17, title: "CI/CD & Deployment", level: "ADVANCED",
      topics: [
        "Git-based DAG versioning",
        "CI/CD pipelines for DAGs",
        "Testing before deployment",
        "Blue/green deployments",
        "Rollback strategies"
      ]
    },
    {
      id: 18, title: "Data Engineering Integrations", level: "ADVANCED",
      topics: [
        "Airflow + Spark",
        "Airflow + Kafka",
        "Airflow + dbt",
        "Warehouse orchestration (Snowflake, BigQuery)",
        "Feature pipelines for ML"
      ]
    },
    {
      id: 19, title: "MLOps with Airflow", level: "ADVANCED",
      topics: [
        "ML pipeline orchestration",
        "Model training pipelines",
        "Batch inference workflows",
        "Model retraining triggers",
        "Feature store integration"
      ]
    },
    {
      id: 20, title: "Security & Governance", level: "EXPERT",
      topics: [
        "RBAC (Role-based access control)",
        "Secrets management",
        "Data governance",
        "Audit logging",
        "Compliance (GDPR, etc.)"
      ]
    },
    {
      id: 21, title: "Production Best Practices", level: "EXPERT",
      topics: [
        "Code organization",
        "Avoiding DAG anti-patterns",
        "Dependency management",
        "High availability setup",
        "Disaster recovery"
      ]
    },
    {
      id: 22, title: "Airflow Internals & Extensibility", level: "EXPERT",
      topics: [
        "Custom operators & sensors",
        "Plugin system",
        "Custom executors",
        "Extending Airflow core",
        "Understanding scheduler internals"
      ]
    },
    {
      id: 23, title: "Real-world Projects", level: "EXPERT",
      topics: [
        "End-to-end ETL pipeline",
        "Streaming + batch hybrid system",
        "ML training + deployment pipeline",
        "Data warehouse orchestration",
        "Enterprise-grade Airflow system design"
      ]
    }
  ]
};