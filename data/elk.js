module.exports = {
  id: "elk",
  label: "ELK Stack",
  icon: "https://www.vectorlogo.zone/logos/elastic/elastic-icon.svg",
  category: "BIG DATA",
  subtitle: "Logging, Search & Observability",
  duration: "~12-16 weeks",
  color: "#f5a623",
  colorRgb: "245,166,35",
  description: "End-to-end ELK roadmap covering Elasticsearch, Logstash, Kibana, log pipelines, search fundamentals, observability, and production operations.",
  phases: [
    {
      id: 1,
      title: "ELK Fundamentals",
      level: "BEGINNER",
      topics: ["What is ELK", "Search and observability basics", "Logs, metrics, and traces overview", "ELK use cases", "Architecture overview", "When to use ELK"]
    },
    {
      id: 2,
      title: "Elasticsearch Foundations",
      level: "BEGINNER",
      topics: ["Documents and indices", "Clusters and nodes", "Shards and replicas", "Near real-time search", "Index lifecycle basics", "Elasticsearch APIs"]
    },
    {
      id: 3,
      title: "Logstash Foundations",
      level: "BEGINNER",
      topics: ["Inputs, filters, outputs", "Pipeline structure", "Common plugins", "Parsing logs", "Transforming events", "Routing data"]
    },
    {
      id: 4,
      title: "Kibana Basics",
      level: "BEGINNER",
      topics: ["Kibana interface", "Data views", "Discover", "Dashboards", "Saved searches", "Basic visualizations"]
    },
    {
      id: 5,
      title: "Data Ingestion Patterns",
      level: "INTERMEDIATE",
      topics: ["Application logs", "System logs", "JSON logs", "Filebeat concepts", "Agent-based shipping", "Ingestion pipeline design"]
    },
    {
      id: 6,
      title: "Index Design and Mapping",
      level: "INTERMEDIATE",
      topics: ["Mappings", "Text vs keyword", "Dynamic mapping", "Templates", "Nested fields", "Schema planning"]
    },
    {
      id: 7,
      title: "Search and Query DSL",
      level: "INTERMEDIATE",
      topics: ["Match queries", "Bool queries", "Filters", "Aggregations", "Sorting and pagination", "Full-text search patterns"]
    },
    {
      id: 8,
      title: "Log Parsing and Enrichment",
      level: "INTERMEDIATE",
      topics: ["Grok filters", "Date parsing", "Field extraction", "Tagging events", "GeoIP enrichment", "Normalization patterns"]
    },
    {
      id: 9,
      title: "Dashboards and Analytics",
      level: "INTERMEDIATE",
      topics: ["Operational dashboards", "Log volume trends", "Error analysis", "Search analytics", "Alert-oriented views", "Storytelling with Kibana"]
    },
    {
      id: 10,
      title: "Observability Workflows",
      level: "ADVANCED",
      topics: ["Application monitoring concepts", "Infrastructure log analysis", "Incident investigation", "Alerting basics", "SLO-minded dashboards", "Troubleshooting flows"]
    },
    {
      id: 11,
      title: "Performance and Scaling",
      level: "ADVANCED",
      topics: ["Shard sizing", "Replication strategy", "Index rollover", "Hot-warm-cold patterns", "Query optimization", "Cluster scaling"]
    },
    {
      id: 12,
      title: "Security and Governance",
      level: "ADVANCED",
      topics: ["Authentication", "Role-based access", "TLS basics", "Multi-tenant Kibana access", "Audit awareness", "Data retention policies"]
    },
    {
      id: 13,
      title: "Operations and Reliability",
      level: "ADVANCED",
      topics: ["Cluster health monitoring", "Snapshots and backups", "Failure recovery", "Monitoring ingest pipelines", "Upgrade planning", "Operational checklists"]
    },
    {
      id: 14,
      title: "ELK with Modern Data Platforms",
      level: "EXPERT",
      topics: ["Kafka to Elasticsearch pipelines", "Dockerized ELK stack", "Cloud-managed Elastic", "SIEM-style workflows", "Observability for microservices", "Data platform integrations"]
    },
    {
      id: 15,
      title: "Production Projects",
      level: "EXPERT",
      topics: ["Centralized logging platform", "API log analytics", "Security event monitoring", "Search dashboard for product logs", "Incident triage workspace", "Production-ready ELK deployment"]
    }
  ]
};
