module.exports = {
  id: "snowflake",
  label: "Snowflake",
  icon: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Snowflake_Logo.svg",
  category: "DATA ENGINEERING",
  subtitle: "Cloud Data Warehouse & Lakehouse",
  duration: "~14 weeks",
  color: "#29b5e8",
  colorRgb: "41,181,232",
  description: "Comprehensive Snowflake roadmap covering fundamentals, SQL development, ingestion, modeling, governance, optimization, and production data engineering.",
  phases: [
    {
      id: 1,
      title: "Snowflake Fundamentals",
      level: "BEGINNER",
      topics: ["What is Snowflake", "Cloud data warehouse concepts", "Storage vs compute separation", "Shared data architecture", "Use cases and workloads", "Snowflake editions"]
    },
    {
      id: 2,
      title: "Snowflake Architecture",
      level: "BEGINNER",
      topics: ["Databases, schemas, tables", "Virtual warehouses", "Cloud services layer", "Micro-partitions", "Metadata services", "Query lifecycle"]
    },
    {
      id: 3,
      title: "Accounts, Roles, and Setup",
      level: "BEGINNER",
      topics: ["Accounts and organizations", "Users and roles", "Role hierarchy", "Warehouses setup", "Resource monitors", "Basic administration"]
    },
    {
      id: 4,
      title: "Snowflake SQL Basics",
      level: "BEGINNER",
      topics: ["DDL", "DML", "SELECT queries", "Filtering and sorting", "Joins", "Aggregations", "Views"]
    },
    {
      id: 5,
      title: "Analytical SQL",
      level: "BEGINNER",
      topics: ["CTEs", "Window functions", "CASE expressions", "Subqueries", "Set operations", "Semi-structured query basics"]
    },
    {
      id: 6,
      title: "Data Types and Semi-structured Data",
      level: "INTERMEDIATE",
      topics: ["Numeric and string types", "Date and timestamp types", "VARIANT", "OBJECT", "ARRAY", "FLATTEN", "JSON querying"]
    },
    {
      id: 7,
      title: "Data Loading Fundamentals",
      level: "INTERMEDIATE",
      topics: ["Internal stages", "External stages", "File formats", "COPY INTO", "Bulk loading", "Load validation", "Error handling"]
    },
    {
      id: 8,
      title: "Continuous Ingestion",
      level: "INTERMEDIATE",
      topics: ["Snowpipe", "Auto-ingest", "Notifications", "Streaming ingestion concepts", "Idempotent loads", "Incremental ingestion patterns"]
    },
    {
      id: 9,
      title: "Data Modeling",
      level: "INTERMEDIATE",
      topics: ["Fact and dimension modeling", "Star schema", "Snowflake schema", "Surrogate keys", "Slowly changing dimensions", "Data marts"]
    },
    {
      id: 10,
      title: "Transformations and ELT",
      level: "INTERMEDIATE",
      topics: ["Staging tables", "Incremental transforms", "Merge patterns", "Task-driven transforms", "dbt workflows", "ELT design patterns"]
    },
    {
      id: 11,
      title: "Performance Optimization",
      level: "ADVANCED",
      topics: ["Micro-partition pruning", "Clustering keys", "Search optimization", "Result cache", "Warehouse sizing", "Query profile analysis", "Cost-performance tradeoffs"]
    },
    {
      id: 12,
      title: "Streams and Tasks",
      level: "ADVANCED",
      topics: ["Change data capture", "Streams", "Tasks", "Task graphs", "Scheduling", "Automated pipelines", "Dependency design"]
    },
    {
      id: 13,
      title: "Security",
      level: "ADVANCED",
      topics: ["RBAC", "Network policies", "Key-pair auth", "SSO and federation", "Encryption", "Data masking", "Row access policies"]
    },
    {
      id: 14,
      title: "Governance and Sharing",
      level: "ADVANCED",
      topics: ["Secure views", "Tagging", "Classification", "Data lineage concepts", "Secure data sharing", "Marketplace basics", "Compliance patterns"]
    },
    {
      id: 15,
      title: "External and Lakehouse Patterns",
      level: "ADVANCED",
      topics: ["External tables", "Iceberg basics", "Unstructured data", "Open table formats", "Hybrid lakehouse patterns", "External functions"]
    },
    {
      id: 16,
      title: "Monitoring and Administration",
      level: "EXPERT",
      topics: ["Query history", "Warehouse monitoring", "Storage monitoring", "Access history", "Auditing", "Cost governance", "Operational runbooks"]
    },
    {
      id: 17,
      title: "Ecosystem Integration",
      level: "EXPERT",
      topics: ["dbt integration", "Airflow orchestration", "Python connector", "Spark connector", "BI integrations", "API usage", "Partner tools"]
    },
    {
      id: 18,
      title: "Production Architecture",
      level: "EXPERT",
      topics: ["Environment strategy", "Multi-team design", "CI/CD for SQL and pipelines", "Disaster recovery", "Cost optimization strategy", "Enterprise architecture patterns"]
    }
  ]
};
