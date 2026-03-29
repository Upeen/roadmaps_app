module.exports = {
  id: "vectordb",
  label: "Vector DB",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
  category: "DATA SCIENCE",
  subtitle: "AI-Powered Search & Storage",
  duration: "~8 weeks",
  color: "#3d73ff",
  colorRgb: "61,115,255",
  description: "Master vector databases for AI/LLM applications, semantic search, and recommendation engines using high-dimensional data.",
  phases: [
    {
      id: 1, title: "Vector Fundamentals", level: "BEGINNER",
      topics: ["What is a Vector Database", "High-dimensional data", "Vectors vs Scalars", "Embedding vectors", "Vector search vs Keyword search"]
    },
    {
      id: 2, title: "Embeddings 101", level: "BEGINNER",
      topics: ["Text embeddings (Word2Vec, BERT, OpenAI)", "Image embeddings (CLIP)", "Multimodal embeddings", "Generating embeddings"]
    },
    {
      id: 3, title: "Similarity Metrics", level: "BEGINNER",
      topics: ["Cosine Similarity", "Euclidean Distance (L2)", "Dot Product", "Jaccard Similarity", "Choosing the right metric"]
    },
    {
      id: 4, title: "Vector DB Architecture", level: "BEGINNER",
      topics: ["Data ingestion", "Encoding", "Storage & Indexing", "Retrieval & Querying", "Metadata filtering"]
    },
    {
      id: 5, title: "Popular Vector DBs", level: "BEGINNER",
      topics: ["Pinecone (SaaS)", "Milvus (Open Source)", "Weaviate", "ChromaDB", "FAISS (Library)"]
    },
    {
      id: 6, title: "Index Algorithms (ANN)", level: "INTERMEDIATE",
      topics: ["Approximate Nearest Neighbor (ANN)", "HNSW (Hierarchical Navigable Small World)", "Flat L2 / IP", "IVF (Inverted File)"]
    },
    {
      id: 7, title: "Scalability Patterns", level: "INTERMEDIATE",
      topics: ["Sharding in Vector DBs", "Clustering & Data partitioning", "Read/Write scaling", "Memory vs Disk storage"]
    },
    {
      id: 8, title: "Search Precision", level: "INTERMEDIATE",
      topics: ["Recall vs Latency", "Precision tuning", "Metric vs Search performance", "Index reconstruction"]
    },
    {
      id: 9, title: "Metadata & Filtering", level: "INTERMEDIATE",
      topics: ["Hybrid Search (Keyword + Vector)", "Metadata indexing", "Pre-filtering vs Post-filtering", "Optimizing metadata queries"]
    },
    {
      id: 10, title: "Embeddings in LLMs", level: "ADVANCED",
      topics: ["Retriever-Reader architecture", "RAG (Retrieval-Augmented Generation)", "Context windows", "Vector storage for LLM memory"]
    },
    {
      id: 11, title: "Data Ingestion Pipelines", level: "ADVANCED",
      topics: ["Batch vs Stream ingestion", "ETL for vectors", "Embedding model integration", "Concurrency management"]
    },
    {
      id: 12, title: "Multimodal Search", level: "ADVANCED",
      topics: ["Searching images with text", "Searching video with audio", "Cross-media retrieval", "Unified embedding space"]
    },
    {
      id: 13, title: "Security & Privacy", level: "ADVANCED",
      topics: ["Access control", "Data isolation", "Private LLM data hosting", "Encryption at rest/in transit"]
    },
    {
      id: 14, title: "Performance Benchmarking", level: "EXPERT",
      topics: ["QPS (Queries Per Second)", "latency-P99", "Recall-at-k", "Benchmarking tools (ann-benchmarks.com)"]
    },
    {
      id: 15, title: "Vector Ops (VectoOps)", level: "EXPERT",
      topics: ["Model monitoring", "Drift detection", "Auto-reindexing", "CI/CD for embedding models"]
    },
    {
      id: 16, title: "Hardware Acceleration", level: "EXPERT",
      topics: ["GPU-accelerated search", "FPGA usage", "SIMD optimization", "Memory-efficient storage"]
    },
    {
      id: 17, title: "Graph-based Vector Search", level: "EXPERT",
      topics: ["Native graph indexes", "Valkyrie/ScANN-like systems", "Advanced HNSW variants", "Navigable small worlds"]
    },
    {
      id: 18, title: "Industry Use Cases", level: "EXPERT",
      topics: ["Semantic search engines", "Recommendation systems", "Fraud detection", "Anomaly detection in IT ops"]
    }
  ]
};
