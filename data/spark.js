module.exports = {
  id: "spark",
  label: "Spark",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/apachespark/apachespark-original.svg",
  category: "DATA SCIENCE",
  subtitle: "Apache Spark for Big Data",
  duration: "~14 weeks",
  color: "#e35b1c",
  colorRgb: "227,91,28",
  description: "Distributed data processing for large-scale analytics, real-time streaming, and machine learning at scale.",
  phases: [
    {
      id: 1, title: "Spark Fundamentals", level: "BEGINNER",
      topics: ["What is Spark", "History", "Stack overview", "Spark vs Hadoop", "In-memory computing"]
    },
    {
      id: 2, title: "Architecture", level: "BEGINNER",
      topics: ["Spark Driver Program", "Executors", "Worker nodes", "Cluster Manager (YARN, Mesos, K8s)"]
    },
    {
      id: 3, title: "Execution Model", level: "BEGINNER",
      topics: ["Spark Jobs", "Stages", "Tasks", "DAG Scheduler", "Task Scheduler"]
    },
    {
      id: 4, title: "Spark Core Basics", level: "BEGINNER",
      topics: ["Cluster communication", "Memory management", "Fault recovery", "Job lifecycle"]
    },
    {
      id: 5, title: "RDD Fundamentals", level: "BEGINNER",
      topics: ["Resilient Distributed Datasets (RDDs)", "Creating RDDs", "Immutable collections", "RDD partitions"]
    },
    {
      id: 6, title: "Transformations", level: "BEGINNER",
      topics: ["Lazy evaluation", "map / filter / flatMap", "union / distinct", "Narrow transformations"]
    },
    {
      id: 7, title: "Spark Actions", level: "BEGINNER",
      topics: ["collect / count / take", "reduce / saveAsTextFile", "Invoking DAG execution"]
    },
    {
      id: 8, title: "Persistence & Caching", level: "INTERMEDIATE",
      topics: ["RDD Lineage", "cache() vs persist()", "Storage levels (Memory, Disk, Off-heap)"]
    },
    {
      id: 9, title: "Wide Transformations", level: "INTERMEDIATE",
      topics: ["Shuffle operations", "groupByKey / reduceByKey", "sortByKey / join", "Distributed hashing"]
    },
    {
      id: 10, title: "Spark DataFrames", level: "INTERMEDIATE",
      topics: ["Creating DataFrames", "DataFrame schema", "DataFrame operations", "Selecting & filtering columns", "Actions in DataFrames"]
    },
    {
      id: 11, title: "DataFrame Optimizations", level: "INTERMEDIATE",
      topics: ["Columnar storage", "Catalyst Optimizer", "Tungsten execution", "Schema inference"]
    },
    {
      id: 12, title: "Spark Datasets", level: "INTERMEDIATE",
      topics: ["Strong typing", "Dataset transformations", "Encoders", "RDD functionality"]
    },
    {
      id: 13, title: "Spark SQL", level: "INTERMEDIATE",
      topics: ["Executing SQL directly", "Temporary views", "Persistent tables", "Hive integration", "SQL engine overview"]
    },
    {
      id: 14, title: "Data Sources", level: "INTERMEDIATE",
      topics: ["CSV / JSON / Parquet / ORC", "Avro / Text files", "JDBC sources", "Connecting to Hive"]
    },
    {
      id: 15, title: "Structured Streaming", level: "ADVANCED",
      topics: ["Real-time analytics", "Micro-batching", "Event-time processing", "Exactly-once guarantees", "Window operations"]
    },
    {
      id: 16, title: "Spark Streaming", level: "ADVANCED",
      topics: ["DStreams basics", "Socket/Kafka streams", "Stateless transformations", "Stateful processing"]
    },
    {
      id: 17, title: "MLlib: ML Basics", level: "ADVANCED",
      topics: ["Distributed machine learning", "MLlib algorithms", "Classification & Regression", "Clustering (K-Means)"]
    },
    {
      id: 18, title: "Feature Engineering", level: "ADVANCED",
      topics: ["Feature scaling", "Vectorization (VectorAssembler)", "Feature pipelines", "ML pipelines"]
    },
    {
      id: 19, title: "GraphX Processing", level: "ADVANCED",
      topics: ["Graph computation", "PageRank", "Connected components", "Graph traversal"]
    },
    {
      id: 20, title: "Optimization", level: "ADVANCED",
      topics: ["Broadcast joins", "Avoiding shuffles", "Partition tuning (repartition vs coalesce)", "Memory layout"]
    },
    {
      id: 21, title: "Configuration", level: "ADVANCED",
      topics: ["Driver/Executor memory settings", "Parallelism configuration", "Configuration parameters", "Environment setup"]
    },
    {
      id: 22, title: "Spark Security", level: "EXPERT",
      topics: ["Authentication & Encryption", "Access control", "Secure cluster config"]
    },
    {
      id: 23, title: "Monitoring & UI", level: "EXPERT",
      topics: ["Spark UI usage", "Monitoring metrics", "Log analysis", "Debugging jobs"]
    },
    {
      id: 24, title: "Spark Integration", level: "EXPERT",
      topics: ["Kafka integration", "Hadoop ecosystem", "Hive & Cassandra", "Big data pipelines"]
    },
    {
      id: 25, title: "Deployment Modes", level: "EXPERT",
      topics: ["Standalone", "Hadoop YARN", "Databricks managed Spark", "Kubernetes (K8s) setup"]
    },
    {
      id: 26, title: "Spark Use Cases", level: "EXPERT",
      topics: ["Log processing", "Fraud detection", "Real-time dashboards", "Recommendation engines", "Enterprise ETL"]
    }
  ]
};
