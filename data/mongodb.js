module.exports = {
  id: "mongodb",
  label: "MongoDB",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
  category: "DEVELOPMENT",
  subtitle: "NoSQL Document Database",
  duration: "~6 weeks",
  color: "#47a248",
  colorRgb: "71,162,72",
  description: "Master the leading NoSQL database for modern applications, focusing on document storage, scalability, and flexible schemas.",
  phases: [
    {
      id: 1, title: "NoSQL Fundamentals", level: "BEGINNER",
      topics: ["Relational vs NoSQL", "What is MongoDB", "BSON vs JSON", "Document-oriented storage", "Key features"]
    },
    {
      id: 2, title: "Installation & Setup", level: "BEGINNER",
      topics: ["Installing MongoDB", "MongoDB Atlas (Cloud)", "Compass GUI", "Mongo Shell (mongosh)", "Connecting to clusters"]
    },
    {
      id: 3, title: "CRUD Operations", level: "BEGINNER",
      topics: ["insert() / insertOne() / insertMany()", "find() with filters", "update() / updateOne() / updateMany()", "delete() / remove()"]
    },
    {
      id: 4, title: "Query Operators", level: "BEGINNER",
      topics: ["$gt / $lt / $eq", "$in / $nin", "$and / $or / $not", "$exists / $type"]
    },
    {
      id: 5, title: "Element & Array Operators", level: "BEGINNER",
      topics: ["$all", "$elemMatch", "$size", "$push / $pull", "$addToSet", "Positional operator ($)"]
    },
    {
      id: 6, title: "Data Modeling", level: "INTERMEDIATE",
      topics: ["Embedding vs Referencing", "Atomic operations", "Schema validation", "Normalization vs Denormalization", "One-to-One / One-to-Many / Many-to-Many"]
    },
    {
      id: 7, title: "Indexing", level: "INTERMEDIATE",
      topics: ["Single field index", "Compound index", "Multikey index", "Text search index", "Hashed index", "Explain() and performance"]
    },
    {
      id: 8, title: "Aggregation Framework (Basics)", level: "INTERMEDIATE",
      topics: ["Pipeline stages", "$match", "$project", "$group", "$sort", "$limit / $skip"]
    },
    {
      id: 9, title: "Advanced Aggregation", level: "INTERMEDIATE",
      topics: ["$unwind", "$lookup (Joins)", "$facet", "$bucket", "$out", "$addField"]
    },
    {
      id: 10, title: "Replication & High Availability", level: "ADVANCED",
      topics: ["Replica Sets", "Primary vs Secondary nodes", "Election & Failover", "Read/Write concerns"]
    },
    {
      id: 11, title: "Sharding & Scalability", level: "ADVANCED",
      topics: ["Horizontal scaling", "Shard keys", "Config servers", "Balancer", "Chunk splitting"]
    },
    {
      id: 12, title: "Storage Engine (WiredTiger)", level: "ADVANCED",
      topics: ["MVCC", "Compression", "Caching", "Journaling", "Snapshotting"]
    },
    {
      id: 13, title: "Transactions & Consistency", level: "ADVANCED",
      topics: ["Multi-document transactions", "ACID guarantees", "Isolation levels", "Session management"]
    },
    {
      id: 14, title: "Security", level: "ADVANCED",
      topics: ["Authentication (SCRAM, LDAP, X.509)", "Role-Based Access Control (RBAC)", "Encryption at rest", "Network isolation"]
    },
    {
      id: 15, title: "Driver Integration", level: "EXPERT",
      topics: ["Node.js driver (Mongoose)", "Python driver (PyMongo)", "Java driver", "Connection pooling", "Retryable writes"]
    },
    {
      id: 16, title: "Performance Tuning", level: "EXPERT",
      topics: ["Index optimization", "Aggregation performance", "Profiling slow queries", "Memory management", "Storage optimization"]
    },
    {
      id: 17, title: "MongoDB Administration", level: "EXPERT",
      topics: ["Backup & Recovery (mongodump / mongorestore)", "Monitoring tools", "Atlas automation", "Ops Manager"]
    },
    {
      id: 18, title: "Real-world Use Cases", level: "EXPERT",
      topics: ["Content management", "Real-time analytics", "IoT data storage", "Personalization engines"]
    }
  ]
};
