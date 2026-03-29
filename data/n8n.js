module.exports = {
  id: "n8n",
  label: "n8n",
  icon: "https://n8n.io/favicon.ico",
  category: "DATA ENGINEERING",
  subtitle: "Workflow Automation & Integrations",
  duration: "~8-12 weeks",
  color: "#ef6c35",
  colorRgb: "239,108,53",
  description: "Hands-on n8n roadmap covering workflow automation, app integrations, APIs, data transformation, self-hosting, and production-ready orchestration patterns.",
  phases: [
    {
      id: 1,
      title: "n8n Foundations",
      level: "BEGINNER",
      topics: ["What is n8n", "Workflow automation concepts", "Low-code vs no-code", "n8n use cases", "Event-driven automation", "When to use n8n"]
    },
    {
      id: 2,
      title: "Setup and Environment",
      level: "BEGINNER",
      topics: ["Cloud vs self-hosted n8n", "Docker setup", "Local installation", "Environment variables", "Admin UI basics", "Project structure"]
    },
    {
      id: 3,
      title: "Editor and Workflow Basics",
      level: "BEGINNER",
      topics: ["Canvas and node editor", "Manual vs triggered runs", "Node connections", "Execution flow", "Saving workflows", "Workflow activation"]
    },
    {
      id: 4,
      title: "Core Nodes",
      level: "BEGINNER",
      topics: ["HTTP Request node", "Set node", "Code node", "IF node", "Merge node", "Wait node"]
    },
    {
      id: 5,
      title: "Triggers and Scheduling",
      level: "BEGINNER",
      topics: ["Webhook trigger", "Cron trigger", "Polling triggers", "App event triggers", "Manual trigger", "Scheduling patterns"]
    },
    {
      id: 6,
      title: "Expressions and Data Mapping",
      level: "INTERMEDIATE",
      topics: ["JSON data model", "Expressions syntax", "Referencing node output", "String and date transformations", "Item linking", "Dynamic parameters"]
    },
    {
      id: 7,
      title: "Working with APIs",
      level: "INTERMEDIATE",
      topics: ["REST API basics", "Authentication methods", "Headers and query params", "Pagination", "Rate limiting awareness", "Error handling with APIs"]
    },
    {
      id: 8,
      title: "Data Transformation",
      level: "INTERMEDIATE",
      topics: ["Filtering records", "Mapping arrays", "Flattening nested JSON", "Aggregating data", "Date and string cleanup", "Reusable transform patterns"]
    },
    {
      id: 9,
      title: "Databases and Files",
      level: "INTERMEDIATE",
      topics: ["Postgres or MySQL nodes", "Reading and writing files", "CSV and JSON workflows", "Binary data handling", "Google Sheets integration", "Data sync basics"]
    },
    {
      id: 10,
      title: "Conditional Logic and Branching",
      level: "INTERMEDIATE",
      topics: ["IF and Switch nodes", "Branch-based processing", "Fallback paths", "Validation checks", "Guard conditions", "Workflow control patterns"]
    },
    {
      id: 11,
      title: "Error Handling and Reliability",
      level: "ADVANCED",
      topics: ["Try/fail patterns", "Error workflows", "Retries", "Dead-letter style handling", "Alerting on failures", "Idempotent automation design"]
    },
    {
      id: 12,
      title: "Custom Logic",
      level: "ADVANCED",
      topics: ["Code node with JavaScript", "Custom functions", "Data enrichment scripts", "External libraries awareness", "Input and output shaping", "Reusable code patterns"]
    },
    {
      id: 13,
      title: "Integrations at Scale",
      level: "ADVANCED",
      topics: ["Slack and email workflows", "CRM automation", "Database to API sync", "Webhook fan-out", "ETL-style automations", "Cross-system orchestration"]
    },
    {
      id: 14,
      title: "Secrets and Security",
      level: "ADVANCED",
      topics: ["Credentials management", "Environment-based secrets", "Webhook security", "User access control", "Sensitive data handling", "Audit considerations"]
    },
    {
      id: 15,
      title: "Deployment and Operations",
      level: "EXPERT",
      topics: ["Docker Compose deployment", "Reverse proxy basics", "Persistent storage", "Queue mode concepts", "Scaling execution", "Backup and recovery"]
    },
    {
      id: 16,
      title: "Observability and Troubleshooting",
      level: "EXPERT",
      topics: ["Execution logs", "Debugging failed runs", "Monitoring workflows", "Performance bottlenecks", "Operational dashboards", "Incident response basics"]
    },
    {
      id: 17,
      title: "Production Patterns",
      level: "EXPERT",
      topics: ["Approval workflows", "Multi-step data pipelines", "Notification systems", "Lead processing automation", "Internal tooling automations", "Production-ready design reviews"]
    }
  ]
};
