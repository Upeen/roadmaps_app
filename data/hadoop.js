module.exports = {
  id: "hadoop",
  label: "Hadoop",
  icon: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Hadoop_logo.svg",
  category: "BIG DATA",
  subtitle: "Distributed Storage & Batch Processing",
  duration: "~12 weeks",
  color: "#f7b924",
  colorRgb: "247,185,36",
  description: "Understand Hadoop as the foundation of large-scale distributed storage, batch compute, and the big-data ecosystem.",
  phases: [
    { id: 1, title: "Big Data Foundations", level: "BEGINNER", topics: ["What is big data", "Volume velocity variety", "Hadoop ecosystem overview", "Why distributed systems matter"] },
    { id: 2, title: "HDFS Architecture", level: "BEGINNER", topics: ["NameNode", "DataNode", "Blocks and replication", "Rack awareness", "Read/write flow"] },
    { id: 3, title: "Cluster Setup", level: "BEGINNER", topics: ["Single-node setup", "Pseudo-distributed mode", "Multi-node ideas", "Core configuration files"] },
    { id: 4, title: "YARN Basics", level: "INTERMEDIATE", topics: ["Resource manager", "Node manager", "Application master", "Scheduling", "Container lifecycle"] },
    { id: 5, title: "MapReduce Core", level: "INTERMEDIATE", topics: ["Mapper", "Reducer", "Shuffle and sort", "Combiner", "Execution flow"] },
    { id: 6, title: "Storage Patterns", level: "INTERMEDIATE", topics: ["File formats", "Compression", "Partitioning", "Small-files problem", "Data locality"] },
    { id: 7, title: "Hive & SQL Layers", level: "INTERMEDIATE", topics: ["Hive overview", "Metastore", "SQL on Hadoop", "Managed vs external tables"] },
    { id: 8, title: "Ingestion & Ecosystem", level: "ADVANCED", topics: ["Sqoop", "Flume", "Kafka handoff", "Batch ingestion", "Data lake layouts"] },
    { id: 9, title: "Security", level: "ADVANCED", topics: ["Kerberos", "HDFS permissions", "Encryption zones", "Multi-tenant clusters", "Audit basics"] },
    { id: 10, title: "Performance Tuning", level: "ADVANCED", topics: ["Memory tuning", "Parallelism", "Block size tuning", "Cluster bottlenecks", "Job optimization"] },
    { id: 11, title: "Operations", level: "EXPERT", topics: ["Monitoring", "Capacity planning", "Failure recovery", "Backup strategy", "Upgrades and maintenance"] },
    { id: 12, title: "Modernization", level: "EXPERT", topics: ["Hadoop vs Spark era", "Cloud migration", "Lakehouse transition", "Legacy workload support", "Hybrid architectures"] }
  ]
};
