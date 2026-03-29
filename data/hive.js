module.exports = {
  id: "hive",
  label: "Apache Hive",
  icon: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Apache_Hive_logo.svg",
  category: "BIG DATA",
  subtitle: "SQL on Hadoop",
  duration: "~12 weeks",
  color: "#f28c28",
  colorRgb: "242,140,40",
  description: "Comprehensive Apache Hive roadmap covering architecture, HiveQL, table design, partitioning, optimization, operations, and interoperability in big-data platforms.",
  phases: [
    {
      id: 1,
      title: "Hive Fundamentals",
      level: "BEGINNER",
      topics: ["What is Hive", "Hive use cases", "Hive vs RDBMS", "Hive vs Spark SQL", "SQL on Hadoop concept", "Warehouse workloads"]
    },
    {
      id: 2,
      title: "Hive Architecture",
      level: "BEGINNER",
      topics: ["Metastore", "Driver and compiler", "Optimizer", "Execution engines", "Storage layers", "How Hive queries run"]
    },
    {
      id: 3,
      title: "Environment and Setup",
      level: "BEGINNER",
      topics: ["Hive installation concepts", "Metastore setup", "Embedded vs remote metastore", "CLI and Beeline", "Configuration files", "Managed Hadoop environments"]
    },
    {
      id: 4,
      title: "HiveQL Basics",
      level: "BEGINNER",
      topics: ["DDL", "DML", "SELECT queries", "Filters", "Ordering", "Aggregations", "Joins"]
    },
    {
      id: 5,
      title: "Data Types and Functions",
      level: "BEGINNER",
      topics: ["Primitive types", "Complex types", "Built-in functions", "Date functions", "String functions", "Conditional logic"]
    },
    {
      id: 6,
      title: "Tables and Storage",
      level: "INTERMEDIATE",
      topics: ["Managed tables", "External tables", "Storage locations", "Table properties", "Schema management", "Lifecycle considerations"]
    },
    {
      id: 7,
      title: "Partitions and Buckets",
      level: "INTERMEDIATE",
      topics: ["Partitioned tables", "Static partitions", "Dynamic partitions", "Bucketing", "Partition pruning", "Choosing partition keys"]
    },
    {
      id: 8,
      title: "File Formats and SerDe",
      level: "INTERMEDIATE",
      topics: ["Text format", "ORC", "Parquet", "Avro", "Compression", "SerDe concepts", "Storage optimization"]
    },
    {
      id: 9,
      title: "Advanced Querying",
      level: "INTERMEDIATE",
      topics: ["CTEs", "Window functions", "Subqueries", "Unions", "Explode and lateral view", "Complex joins", "Analytical query patterns"]
    },
    {
      id: 10,
      title: "Loading and Transforming Data",
      level: "INTERMEDIATE",
      topics: ["LOAD DATA", "INSERT patterns", "CTAS", "Overwrite vs append", "Incremental load design", "ETL/ELT with Hive"]
    },
    {
      id: 11,
      title: "Optimization Basics",
      level: "ADVANCED",
      topics: ["Statistics collection", "Execution plans", "Map-side joins", "Partition pruning", "Bucketing benefits", "Reducing shuffle", "Small-file handling"]
    },
    {
      id: 12,
      title: "Advanced Optimization",
      level: "ADVANCED",
      topics: ["Tez execution", "LLAP basics", "Vectorization", "Cost-based optimizer", "Query tuning patterns", "Resource usage tuning"]
    },
    {
      id: 13,
      title: "Security and Governance",
      level: "ADVANCED",
      topics: ["Authorization models", "Ranger or Sentry concepts", "Metastore permissions", "Audit and lineage basics", "Data governance patterns", "Multi-tenant usage"]
    },
    {
      id: 14,
      title: "Warehouse Design with Hive",
      level: "ADVANCED",
      topics: ["Fact and dimension models", "Slowly changing dimensions", "Snapshot tables", "Data marts", "Naming conventions", "Production schema design"]
    },
    {
      id: 15,
      title: "Operations and Troubleshooting",
      level: "EXPERT",
      topics: ["Metastore management", "Monitoring queries", "Common failures", "Partition repair", "Metadata issues", "Performance troubleshooting", "Operational runbooks"]
    },
    {
      id: 16,
      title: "Interoperability and Migration",
      level: "EXPERT",
      topics: ["Hive with Spark", "External engines", "Lakehouse migration", "Legacy platform support", "Format compatibility", "Modernization strategy"]
    }
  ]
};
