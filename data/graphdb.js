module.exports = {
  id: "graphdb",
  label: "Graph DB",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/neo4j/neo4j-original.svg",
  category: "DEVELOPMENT",
  subtitle: "Analyzing Connected Data",
  duration: "~10 weeks",
  color: "#ffc940",
  colorRgb: "255,201,64",
  description: "Master graph databases for social networks, fraud detection, and complex relationship analysis using nodes, edges, and properties.",
  phases: [
    {
      id: 1, title: "Graph Fundamentals", level: "BEGINNER",
      topics: ["What is a Graph Database", "Nodes vs Edges", "Properties & Labels", "Graph vs Relational", "NoSQL vs Graph"]
    },
    {
      id: 2, title: "Graph Theory Intro", level: "BEGINNER",
      topics: ["Directed vs Undirected", "Weighted vs Unweighted", "Cyclic vs Acyclic", "Graph traversal basics"]
    },
    {
      id: 3, title: "Popluar Graph DBs", level: "BEGINNER",
      topics: ["Neo4j (Native)", "Amazon Neptune (Managed)", "JanusGraph", "ArangoDB (Multi-model)", "RedisGraph", "Memgraph"]
    },
    {
      id: 4, title: "Query Languages", level: "BEGINNER",
      topics: ["Cypher (Neo4j)", "Gremlin (TinkerPop)", "SPARQL (RDF)", "GQL (Standard)"]
    },
    {
      id: 5, title: "Cypher Basics", level: "BEGINNER",
      topics: ["MATCH ... RETURN", "WHERE / CREATE / DELETE", "SET (properties)", "MERGE (upsert)"]
    },
    {
      id: 6, title: "Data Modeling", level: "INTERMEDIATE",
      topics: ["LPG (Labeled Property Graph)", "RDF (Resource Description Framework)", "Graph modeling patterns", "Normalization in graphs"]
    },
    {
      id: 7, title: "Traversal Patterns", level: "INTERMEDIATE",
      topics: ["BFS (Breadth-First Search)", "DFS (Depth-First Search)", "Shortest path (Dijkstra)", "Variable-length paths"]
    },
    {
      id: 8, title: "Graph Algorithms (Basics)", level: "INTERMEDIATE",
      topics: ["Centrality (Degree, Betweenness)", "Clustering (Louvain, WCC)", "PageRank", "Similarity (Jaccard)"]
    },
    {
      id: 9, title: "Graph Schema & Rules", level: "INTERMEDIATE",
      topics: ["Schema-free vs Schema-enforced", "Constraints & Uniqueness", "Indexing properties"]
    },
    {
      id: 10, title: "Graph Visualization", level: "INTERMEDIATE",
      topics: ["Neo4j Browser", "Gephi", "Linkurious", "D3.js for graphs"]
    },
    {
      id: 11, title: "Storage Engine Internals", level: "ADVANCED",
      topics: ["Native graph storage", "Index-free adjacency", "Memory management", "Record layout"]
    },
    {
      id: 12, title: "Distributed Graphs", level: "ADVANCED",
      topics: ["Graph partitioning", "Sharding challenges", "Replication", "Horizontal vs Vertical scaling"]
    },
    {
      id: 13, title: "Graph Transactions", level: "ADVANCED",
      topics: ["ACID vs BASE", "Concurrency control", "Isolation levels in graphs"]
    },
    {
      id: 14, title: "Graph Data Science (GDS)", level: "ADVANCED",
      topics: ["GDS library (Neo4j)", "Predictive modeling on graphs", "Entity resolution", "Graph embeddings (Node2Vec)"]
    },
    {
      id: 15, title: "Integration & ETL", level: "EXPERT",
      topics: ["Importing from CSV/SQL", "APOC library", "Real-time streaming (Kafka + Neo4j)", "Spark GraphX integration"]
    },
    {
      id: 16, title: "Performance Tuning", level: "EXPERT",
      topics: ["Query optimization (EXPLAIN/PROFILE)", "Indexing strategy", "Memory configuration", "Avoiding Cartesian products"]
    },
    {
      id: 17, title: "Security", level: "EXPERT",
      topics: ["Authentication & RBAC", "Encryption", "Audit logging", "Fine-grained access control"]
    },
    {
      id: 18, title: "Real-world Applications", level: "EXPERT",
      topics: ["Fraud detection in finance", "Social network analysis", "Identity management", "Knowledge graphs", "Recommendation systems"]
    }
  ]
};
