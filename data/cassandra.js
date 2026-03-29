module.exports = {
  id: "cassandra",
  label: "Cassandra",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/apache/apache-original.svg",
  category: "DEVELOPMENT",
  subtitle: "Distributed Wide-Column NoSQL",
  duration: "~10 weeks",
  color: "#1287b1",
  colorRgb: "18,135,177",
  description: "Master the linearly scalable distributed database designed for fault tolerance and massive datasets.",
  phases: [
    {
      id: 1, title: "NoSQL Architectures", level: "BEGINNER",
      topics: ["What is Cassandra", "History", "Wide-column store vs Master-slave", "CAP Theorem", "Linear scalability"]
    },
    {
      id: 2, title: "Cassandra Architecture", level: "BEGINNER",
      topics: ["Peer-to-Peer architecture", "Nodes & Rings", "Gossip protocol", "Snitch", "Cluster/Datacenter focus"]
    },
    {
      id: 3, title: "Data Storage Model", level: "BEGINNER",
      topics: ["Keyspaces", "Tables", "Columns", "Data types", "Partitions", "Clustering columns"]
    },
    {
      id: 4, title: "CQL Fundamentals", level: "BEGINNER",
      topics: ["Cassandra Query Language (CQL)", "cqlsh", "SELECT / INSERT / UPDATE / DELETE", "WHERE clause limitations"]
    },
    {
      id: 5, title: "Data Partitioning", level: "BEGINNER",
      topics: ["Partitioning logic", "Partition Keys", "Hashed partitioning", "Data distribution across nodes"]
    },
    {
      id: 6, title: "Data Modeling", level: "INTERMEDIATE",
      topics: ["Query-driven design", "Denormalization patterns", "Normal forms vs Wide collections", "Secondary indexes", "Materialized views"]
    },
    {
      id: 7, title: "Replication Strategies", level: "INTERMEDIATE",
      topics: ["Replication factor", "SimpleStrategy vs NetworkTopologyStrategy", "Replica location", "High availability setup"]
    },
    {
      id: 8, title: "Tunable Consistency", level: "INTERMEDIATE",
      topics: ["Consistency levels (ONE, QUORUM, ALL)", "Read vs Write consistency", "Hinted handoff", "Read repair"]
    },
    {
      id: 9, title: "Write Path Internals", level: "INTERMEDIATE",
      topics: ["Commitlog", "Memtables", "SSTables", "Bloom filters", "Index summary"]
    },
    {
      id: 10, title: "Compaction & Clean-up", level: "INTERMEDIATE",
      topics: ["Merging SSTables", "Tombstones", "Compaction strategies (SizeTiered, Leveled, TimeWindow)"]
    },
    {
      id: 11, title: "Read Path Internals", level: "ADVANCED",
      topics: ["Read sequence", "Row cache", "Key cache", "Chunk cache", "Coordinator node focus"]
    },
    {
      id: 12, title: "Lightweight Transactions", level: "ADVANCED",
      topics: ["Paxos protocol", "IF NOT EXISTS", "Compare-and-set", "ACID in Cassandra"]
    },
    {
      id: 13, title: "Performance Tuning", level: "ADVANCED",
      topics: ["JVM tuning", "Memory management", "I/O optimization", "Partition size management", "Anti-entropy repair"]
    },
    {
      id: 14, title: "Monitoring & UI", level: "ADVANCED",
      topics: ["nodetool", "JMX reporting", "Cassandra logs", "Prometheus/Grafana setup"]
    },
    {
      id: 15, title: "Deployment & Scaling", level: "EXPERT",
      topics: ["Multi-DC deployment", "Adding/Removing nodes", "Cluster expansion", "Backup & Restore strategy"]
    },
    {
      id: 16, title: "Driver Development", level: "EXPERT",
      topics: ["Java/Python/Node.js drivers", "Token-aware balancing", "Retry policies", "Execution profiles"]
    },
    {
      id: 17, title: "Kubernetes & Cassandra", level: "EXPERT",
      topics: ["K8ssandra", "StatefulSets", "Operator patterns", "Storage orchestration"]
    },
    {
      id: 18, title: "Spark & Cassandra", level: "EXPERT",
      topics: ["Spark-Cassandra Connector", "Distributed analytics", "Reading/Writing at scale"]
    },
    {
      id: 19, title: "Real-world Use Cases", level: "EXPERT",
      topics: ["Time-series data", "Log aggregation", "Message storage", "Large-scale web apps"]
    }
  ]
};
