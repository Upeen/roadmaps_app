module.exports = {
  id: "dbt",
  label: "dbt",
  icon: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Dbt-labs-logo-square.svg",
  category: "DATA ENGINEERING",
  subtitle: "Analytics Engineering Workflow",
  duration: "~8 weeks",
  color: "#ff694b",
  colorRgb: "255,105,75",
  description: "Learn dbt to build tested, documented, version-controlled transformation layers for warehouse analytics and BI.",
  phases: [
    { id: 1, title: "Analytics Engineering Basics", level: "BEGINNER", topics: ["What is dbt", "Analytics engineering role", "Warehouse-first workflows", "dbt project anatomy"] },
    { id: 2, title: "Project Setup", level: "BEGINNER", topics: ["Profiles", "Targets", "Environment config", "Running dbt", "Connecting to warehouse"] },
    { id: 3, title: "Models", level: "BEGINNER", topics: ["Staging models", "Intermediate models", "Mart models", "Refs", "Sources"] },
    { id: 4, title: "Testing", level: "INTERMEDIATE", topics: ["Schema tests", "Custom tests", "Data quality", "Freshness checks", "Trust in datasets"] },
    { id: 5, title: "Documentation & Lineage", level: "INTERMEDIATE", topics: ["Docs blocks", "Generated docs", "Column descriptions", "Lineage graph", "Semantic understanding"] },
    { id: 6, title: "Jinja & Macros", level: "INTERMEDIATE", topics: ["Jinja basics", "Reusable macros", "Conditional logic", "Package usage", "DRY transformations"] },
    { id: 7, title: "Snapshots & Incremental Models", level: "ADVANCED", topics: ["Type 2 history", "Incremental strategies", "Merge patterns", "Late-arriving data", "Warehouse efficiency"] },
    { id: 8, title: "Packages & CI", level: "ADVANCED", topics: ["dbt packages", "Pre-commit checks", "Slim CI", "PR workflows", "Environment promotion"] },
    { id: 9, title: "Orchestration", level: "ADVANCED", topics: ["Airflow integration", "Jobs and schedules", "Dependencies", "Alerting", "Operational patterns"] },
    { id: 10, title: "Production Analytics Engineering", level: "EXPERT", topics: ["Model standards", "Governance", "Performance tuning", "Domain ownership", "Scalable team workflows"] }
  ]
};
