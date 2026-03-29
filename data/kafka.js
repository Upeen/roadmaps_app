module.exports = {
  id: "kafka",
  label: "Kafka",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/apachekafka/apachekafka-original.svg",
  category: "DEVELOPMENT",
  subtitle: "Distributed Event Streaming",
  duration: "~12 weeks",
  color: "#000000",
  colorRgb: "0,0,0",
  description: "Real-time event streaming platform for high-throughput, low-latency data pipelines and microservices messaging.",
  phases: [
    {
      id: 1, title: "Kafka Fundamentals", level: "BEGINNER",
      topics: ["What is Kafka", "History", "Event-driven architecture", "Pub-sub model", "Kafka vs RabbitMQ"]
    },
    {
      id: 2, title: "Kafka Architecture", level: "BEGINNER",
      topics: ["Producers & Consumers", "Brokers & Clusters", "Topics & Partitions", "Fault tolerance"]
    },
    {
      id: 3, title: "Topics & Partitions", level: "BEGINNER",
      topics: ["Creating topics", "Configuring partitions", "Scaling and Parallelism", "Deletion & Retention"]
    },
    {
      id: 4, title: "Producers", level: "BEGINNER",
      topics: ["Producer API", "Message publishing", "Acknowledgements (acks)", "Batching & Retries"]
    },
    {
      id: 5, title: "Consumers", level: "BEGINNER",
      topics: ["Consumer API", "Message polling", "Consumer configuration", "Offset tracking", "Consumer lag"]
    },
    {
      id: 6, title: "Consumer Groups", level: "INTERMEDIATE",
      topics: ["Group architecture", "Partition rebalancing", "Load balancing", "Coordination", "Manual vs Auto offset commits"]
    },
    {
      id: 7, title: "Message Structure", level: "INTERMEDIATE",
      topics: ["Keys & Values", "Headers & Timestamps", "Serialization (JSON, Avro, Protobuf)", "Deserialization patterns"]
    },
    {
      id: 8, title: "Brokers & Clusters", level: "INTERMEDIATE",
      topics: ["Broker responsibilities", "Clustering", "Broker failover", "Leader election", "Zookeeper dependence vs KRaft"]
    },
    {
      id: 9, title: "Replication", level: "INTERMEDIATE",
      topics: ["Replication factor", "Leader vs Follower replicas", "In-Sync Replicas (ISR)", "Replica recovery"]
    },
    {
      id: 10, title: "Offset Management", level: "INTERMEDIATE",
      topics: ["Commit strategy", "Offset reset strategies", "Manual commit control", "Tracking offsets in __consumer_offsets"]
    },
    {
      id: 11, title: "Kafka Log Storage", level: "INTERMEDIATE",
      topics: ["Commit logs", "Log segments", "Log indexing", "Log compaction", "Cleanup policies"]
    },
    {
      id: 12, title: "Kafka Streams Basics", level: "ADVANCED",
      topics: ["Stream Processing library", "Stateless transformations", "Stream joins", "Aggregations", "Windowing"]
    },
    {
      id: 13, title: "Kafka Connect", level: "ADVANCED",
      topics: ["Source connectors", "Sink connectors", "Kafka Connect architecture", "Common database/S3/search connectors"]
    },
    {
      id: 14, title: "Schema Registry", level: "ADVANCED",
      topics: ["Schema management", "Schema evolution", "Compatibility rules", "Confluent Schema Registry", "Avro/Protobuf integration"]
    },
    {
      id: 15, title: "Performance Tuning", level: "ADVANCED",
      topics: ["Throughput optimization", "Producer-level (linger.ms, batch.size)", "Consumer-level (fetch.min.bytes)", "Partition tuning"]
    },
    {
      id: 16, title: "Kafka Security", level: "ADVANCED",
      topics: ["Authentication & SSL/TLS", "Authorization (ACLs)", "SASL and Kerberos", "Encryption at rest"]
    },
    {
      id: 17, title: "Monitoring", level: "EXPERT",
      topics: ["Kafka metrics", "Prometheus & Grafana", "Consumer lag monitoring", "Cluster health", "Log analysis tools"]
    },
    {
      id: 18, title: "Deployment Modes", level: "EXPERT",
      topics: ["Cluster setup", "Docker deployment", "Kubernetes (Strimzi)", "Managed services (Confluent, MSK)"]
    },
    {
      id: 19, title: "Fault Tolerance", level: "EXPERT",
      topics: ["Broker failures", "Leader election", "Partition reassignment", "Disaster recovery", "Multi-DC clusters"]
    },
    {
      id: 20, title: "Scaling", level: "EXPERT",
      topics: ["Horizontal scaling", "Adding brokers", "Partition expansion", "Rebalancing automation"]
    },
    {
      id: 21, title: "Integration", level: "EXPERT",
      topics: ["Spark & Flink integration", "Data warehouse ingestion", "Elasticsearch sinks", "Event-driven microservices"]
    },
    {
      id: 22, title: "Administration", level: "EXPERT",
      topics: ["Command line tools", "Configuration tuning", "Access management", "Log cleanup strategies"]
    },
    {
      id: 23, title: "DevOps for Kafka", level: "EXPERT",
      topics: ["CI/CD pipelines", "Infrastructure as Code (Terraform)", "Automated deployments", "Testing workflows"]
    },
    {
      id: 24, title: "Design Patterns", level: "EXPERT",
      topics: ["Event sourcing", "CQRS", "Log aggregation", "Saga pattern in microservices"]
    },
    {
      id: 25, title: "Kafka Use Cases", level: "EXPERT",
      topics: ["Real-time financial processing", "Fraud detection", "IoT telemetry", "User activity tracking", "Big data ingestion"]
    },
    {
      id: 26, title: "Advanced Topics", level: "EXPERT",
      topics: ["Exactly-once delivery (EoS)", "Idempotent producers", "Transactional messaging", "KRaft architecture details"]
    }
  ]
};
