module.exports = {
  id: "bigquery",
  label: "Google BigQuery",
  icon: "https://www.vectorlogo.zone/logos/google_bigquery/google_bigquery-icon.svg",
  category: "DATA ENGINEERING",
  subtitle: "Serverless Cloud Data Warehouse",
  duration: "~14 weeks",
  color: "#4285f4",
  colorRgb: "66,133,244",
  description: "Comprehensive BigQuery roadmap from warehouse basics and SQL to ingestion, modeling, optimization, security, ML, and production architecture on GCP.",
  phases: [
    {
      id: 1,
      title: "BigQuery Foundations",
      level: "BEGINNER",
      topics: ["What is BigQuery", "Serverless analytics model", "Columnar storage", "Separation of compute and storage", "BigQuery use cases", "How BigQuery fits in GCP"]
    },
    {
      id: 2,
      title: "GCP and BigQuery Setup",
      level: "BEGINNER",
      topics: ["Projects and billing", "IAM basics", "Datasets", "Tables", "BigQuery Studio", "Query editor", "Regions and locations"]
    },
    {
      id: 3,
      title: "BigQuery SQL Basics",
      level: "BEGINNER",
      topics: ["DDL", "DML", "SELECT queries", "Filters and sorting", "Joins", "Aggregations", "Views"]
    },
    {
      id: 4,
      title: "Analytical SQL",
      level: "BEGINNER",
      topics: ["Window functions", "CTEs", "CASE logic", "Arrays and structs", "Nested data", "Subqueries", "Set operations"]
    },
    {
      id: 5,
      title: "Loading and Exporting Data",
      level: "INTERMEDIATE",
      topics: ["Batch loading", "Cloud Storage loads", "CSV and JSON", "Parquet and Avro", "External tables", "Exports", "Load job monitoring"]
    },
    {
      id: 6,
      title: "Data Design",
      level: "INTERMEDIATE",
      topics: ["Partitioned tables", "Clustered tables", "Schema design", "Nested and repeated columns", "Table expiration", "Data layout decisions"]
    },
    {
      id: 7,
      title: "Transformations and Modeling",
      level: "INTERMEDIATE",
      topics: ["Staging models", "Intermediate models", "Data marts", "Incremental modeling", "dbt or Dataform", "Warehouse modeling patterns"]
    },
    {
      id: 8,
      title: "Performance and Cost Optimization",
      level: "INTERMEDIATE",
      topics: ["Bytes scanned", "Query plan review", "Partition pruning", "Clustering efficiency", "Materialized views", "Caching behavior", "Cost controls"]
    },
    {
      id: 9,
      title: "Automation and Scripting",
      level: "ADVANCED",
      topics: ["Scheduled queries", "Stored procedures", "BigQuery scripting", "Temporary tables", "Parameterized queries", "Automated workflows"]
    },
    {
      id: 10,
      title: "Streaming and Real-time Patterns",
      level: "ADVANCED",
      topics: ["Streaming inserts", "Pub/Sub integration", "Dataflow pipelines", "Near real-time reporting", "Late-arriving data", "Operational ingestion design"]
    },
    {
      id: 11,
      title: "Security and Governance",
      level: "ADVANCED",
      topics: ["IAM roles", "Dataset permissions", "Row-level security", "Column-level security", "Policy tags", "Audit logs", "Data governance"]
    },
    {
      id: 12,
      title: "BigQuery Ecosystem",
      level: "ADVANCED",
      topics: ["Looker integration", "BI tools", "Cloud Storage", "Dataproc handoff", "Cloud Functions", "Composer orchestration", "Vertex AI integration"]
    },
    {
      id: 13,
      title: "Advanced Analytics",
      level: "EXPERT",
      topics: ["Geospatial SQL", "Approximate functions", "User-defined functions", "Remote functions", "Large-scale transformations", "Advanced SQL tuning"]
    },
    {
      id: 14,
      title: "BigQuery ML",
      level: "EXPERT",
      topics: ["BigQuery ML basics", "Regression", "Classification", "Forecasting", "Model evaluation", "Feature engineering in SQL", "Inference workflows"]
    },
    {
      id: 15,
      title: "Operations and Monitoring",
      level: "EXPERT",
      topics: ["Job monitoring", "Reservations and slots", "Capacity planning", "Observability", "Access review", "Troubleshooting query failures"]
    },
    {
      id: 16,
      title: "Production Architecture",
      level: "EXPERT",
      topics: ["Environment strategy", "Cost governance", "CI/CD patterns", "Multi-team dataset design", "Enterprise data platform patterns", "Production runbooks"]
    }
  ]
};
