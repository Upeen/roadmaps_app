module.exports = {
  id: "powerbi",
  label: "Power BI",
  icon: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Power_bi_logo_black.svg",
  category: "DATA SCIENCE",
  subtitle: "Business Intelligence & Visualization",
  duration: "~12 weeks",
  color: "#f2c811",
  colorRgb: "242,200,17",
  description:
    "Microsoft's leading BI platform for data transformation, modeling, interactive reporting, and enterprise analytics.",

  phases: [
    {
      id: 1,
      title: "BI Fundamentals",
      level: "BEGINNER",
      milestone: "Foundations",
      estimatedWeeks: 1,
      tags: ["BI", "Concepts"],
      projects: ["Create BI architecture diagram"],
      topics: [
        "What is BI",
        "Data analytics vs BI",
        "BI architecture",
        "Data warehousing concepts",
        "OLTP vs OLAP",
        "ETL vs ELT"
      ]
    },
    {
      id: 2,
      title: "Power BI Ecosystem",
      level: "BEGINNER",
      milestone: "Foundations",
      estimatedWeeks: 1,
      tags: ["Tools"],
      projects: ["Install and explore Power BI tools"],
      topics: [
        "Power BI Desktop",
        "Power BI Service",
        "Power BI Mobile",
        "Power BI Gateway",
        "Fabric integration"
      ]
    },
    {
      id: 3,
      title: "Desktop Interface",
      level: "BEGINNER",
      milestone: "Foundations",
      estimatedWeeks: 1,
      tags: ["UI"],
      projects: ["Build first simple report"],
      topics: [
        "Report view",
        "Data view",
        "Model view",
        "Fields pane",
        "Visualizations pane",
        "Filters pane",
        "Properties pane"
      ]
    },
    {
      id: 4,
      title: "Data Connectivity",
      level: "BEGINNER",
      milestone: "Data Preparation",
      estimatedWeeks: 1,
      tags: ["Data"],
      projects: ["Connect Excel + API dataset"],
      topics: [
        "Importing data",
        "Excel & CSV",
        "JSON files",
        "Databases & Web APIs",
        "Cloud sources",
        "Common connectors"
      ]
    },
    {
      id: 5,
      title: "Data Import Modes",
      level: "BEGINNER",
      milestone: "Data Preparation",
      estimatedWeeks: 1,
      tags: ["Performance"],
      projects: ["Compare Import vs DirectQuery"],
      topics: [
        "Import mode",
        "DirectQuery",
        "Live connection",
        "Composite models",
        "Hybrid tables"
      ]
    },
    {
      id: 6,
      title: "Power Query Editor",
      level: "BEGINNER",
      milestone: "Data Preparation",
      estimatedWeeks: 1,
      tags: ["ETL"],
      projects: ["Clean raw dataset"],
      topics: [
        "Query editor interface",
        "Data profiling",
        "Query dependencies",
        "Data preview",
        "Step management"
      ]
    },
    {
      id: 7,
      title: "Core Transformations",
      level: "BEGINNER",
      milestone: "Data Preparation",
      estimatedWeeks: 1,
      tags: ["ETL"],
      projects: ["Prepare clean dataset"],
      topics: [
        "Removing duplicates",
        "Filtering rows",
        "Changing data types",
        "Splitting & renaming columns",
        "Replacing values"
      ]
    },
    {
      id: 8,
      title: "Advanced Transformations",
      level: "INTERMEDIATE",
      milestone: "Data Preparation",
      estimatedWeeks: 1,
      tags: ["ETL", "M"],
      dependsOn: [7],
      projects: ["Build parameterized queries"],
      topics: [
        "Pivot & Unpivot",
        "Group by",
        "Conditional columns",
        "Query folding",
        "M language basics",
        "Parameterized queries"
      ]
    },
    {
      id: 9,
      title: "Data Modeling",
      level: "INTERMEDIATE",
      milestone: "Modeling",
      estimatedWeeks: 1,
      tags: ["Modeling"],
      projects: ["Create star schema model"],
      topics: [
        "Tables & Relationships",
        "Cardinality",
        "Cross filter direction",
        "Active vs Inactive relationships",
        "Star & Snowflake schema"
      ]
    },
    {
      id: 10,
      title: "DAX Fundamentals",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 2,
      tags: ["DAX"],
      dependsOn: [9],
      projects: ["Build KPI measures"],
      topics: [
        "DAX syntax",
        "Calculated columns",
        "Measures",
        "Calculated tables",
        "Row vs Filter context"
      ]
    },
    {
      id: 11,
      title: "Basic DAX Functions",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10],
      projects: ["Create aggregation metrics"],
      topics: [
        "SUM / AVERAGE",
        "COUNT / COUNTROWS",
        "MIN / MAX",
        "DISTINCTCOUNT"
      ]
    },
    {
      id: 12,
      title: "Logical DAX",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10],
      projects: ["Conditional KPI logic"],
      topics: ["IF", "SWITCH", "AND / OR / NOT", "IFERROR"]
    },
    {
      id: 13,
      title: "Filter & Context",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10],
      projects: ["Context-based calculations"],
      topics: [
        "FILTER",
        "ALL / ALLEXCEPT",
        "REMOVEFILTERS",
        "VALUES",
        "SELECTEDVALUE",
        "KEEPFILTERS"
      ]
    },
    {
      id: 14,
      title: "Time Intelligence",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10],
      projects: ["YTD vs YOY dashboard"],
      topics: [
        "DATEADD",
        "SAMEPERIODLASTYEAR",
        "TOTALYTD / MTD / QTD",
        "Year-over-year growth"
      ]
    },
    {
      id: 15,
      title: "Iterator Functions",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10],
      projects: ["Row-level calculations"],
      topics: ["SUMX", "AVERAGEX", "COUNTX", "MINX", "MAXX"]
    },
    {
      id: 16,
      title: "Table Functions",
      level: "INTERMEDIATE",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10],
      projects: ["Build summary tables"],
      topics: [
        "SUMMARIZE",
        "ADDCOLUMNS",
        "CROSSJOIN",
        "GENERATE",
        "UNION / INTERSECT / EXCEPT"
      ]
    },
    {
      id: 17,
      title: "Advanced DAX",
      level: "ADVANCED",
      milestone: "DAX",
      estimatedWeeks: 1,
      tags: ["DAX"],
      dependsOn: [10, 13],
      projects: ["Dynamic ranking dashboard"],
      topics: [
        "CALCULATE",
        "CALCULATETABLE",
        "Context transition",
        "Variables in DAX",
        "Dynamic measures",
        "Ranking calculations"
      ]
    },
    {
      id: 18,
      title: "Core Visualization",
      level: "ADVANCED",
      milestone: "Visualization",
      estimatedWeeks: 1,
      tags: ["Charts"],
      projects: ["Sales dashboard"],
      topics: [
        "Column & Bar charts",
        "Line & Area charts",
        "Pie & Donut charts",
        "Scatter plots",
        "Tree maps",
        "Funnel charts"
      ]
    },
    {
      id: 19,
      title: "Advanced Visuals",
      level: "ADVANCED",
      milestone: "Visualization",
      estimatedWeeks: 1,
      tags: ["Charts"],
      dependsOn: [18],
      projects: ["AI visuals dashboard"],
      topics: [
        "Decomposition tree",
        "Key influencers",
        "Custom visuals",
        "R & Python visuals"
      ]
    },
    {
      id: 20,
      title: "Filters & Interactivity",
      level: "ADVANCED",
      milestone: "Visualization",
      estimatedWeeks: 1,
      tags: ["UX"],
      dependsOn: [18],
      projects: ["Interactive drill-through report"],
      topics: [
        "Slicers & Sync slicers",
        "Drill-down / Drill-through",
        "Tooltips",
        "Cross-filtering",
        "Visual level filters"
      ]
    },
    {
      id: 21,
      title: "Conditional Formatting",
      level: "ADVANCED",
      milestone: "Visualization",
      estimatedWeeks: 1,
      tags: ["UX"],
      projects: ["Dynamic color KPIs"],
      topics: [
        "Color scales",
        "Data bars",
        "Icon sets",
        "Conditional rules",
        "Dynamic formatting"
      ]
    },
    {
      id: 22,
      title: "Dashboards",
      level: "ADVANCED",
      milestone: "Visualization",
      estimatedWeeks: 1,
      tags: ["Storytelling"],
      projects: ["Executive dashboard"],
      topics: [
        "Dashboard layout",
        "KPI dashboards",
        "Executive summaries",
        "Interactive storytelling",
        "Operational dashboards"
      ]
    },
    {
      id: 23,
      title: "Power BI Service",
      level: "ADVANCED",
      milestone: "Deployment",
      estimatedWeeks: 1,
      tags: ["Cloud"],
      projects: ["Publish + share report"],
      topics: [
        "Publishing reports",
        "Workspaces & Apps",
        "Sharing reports",
        "Data refresh",
        "Collaboration"
      ]
    },
    {
      id: 24,
      title: "Dataflows",
      level: "ADVANCED",
      milestone: "Deployment",
      estimatedWeeks: 1,
      tags: ["ETL"],
      projects: ["Create reusable dataflow"],
      topics: [
        "Creating dataflows",
        "Dataflow management",
        "Reusable pipelines"
      ]
    },
    {
      id: 25,
      title: "Security & Governance",
      level: "ADVANCED",
      milestone: "Enterprise BI",
      estimatedWeeks: 1,
      tags: ["Security"],
      projects: ["Implement RLS"],
      topics: [
        "Row Level Security (RLS)",
        "Object level security",
        "Dataset permissions",
        "Workspace roles",
        "Compliance"
      ]
    },
    {
      id: 26,
      title: "Performance Tuning",
      level: "EXPERT",
      milestone: "Optimization",
      estimatedWeeks: 1,
      tags: ["Performance"],
      projects: ["Optimize slow report"],
      topics: [
        "Model optimization",
        "DAX optimization",
        "Query performance",
        "Aggregations",
        "Reducing dataset size"
      ]
    },
    {
      id: 27,
      title: "Administration",
      level: "EXPERT",
      milestone: "Enterprise BI",
      estimatedWeeks: 1,
      tags: ["Admin"],
      projects: ["Monitor usage metrics"],
      topics: [
        "Admin portal",
        "Tenant settings",
        "Usage metrics",
        "Performance monitoring"
      ]
    },
    {
      id: 28,
      title: "Deployment Pipelines",
      level: "EXPERT",
      milestone: "DevOps",
      estimatedWeeks: 1,
      tags: ["CI/CD"],
      projects: ["Deploy across environments"],
      topics: [
        "Version control",
        "CI/CD integration",
        "Lifecycle management",
        "Deployment stages"
      ]
    },
    {
      id: 29,
      title: "Integration",
      level: "EXPERT",
      milestone: "Development",
      estimatedWeeks: 1,
      tags: ["Integration"],
      projects: ["Integrate with SQL + Python"],
      topics: [
        "Excel integration",
        "SQL & Azure integration",
        "Python & R scripts",
        "Embedded analytics"
      ]
    },
    {
      id: 30,
      title: "Power BI Embedded",
      level: "EXPERT",
      milestone: "Development",
      estimatedWeeks: 1,
      tags: ["Embedding"],
      projects: ["Embed report in app"],
      topics: [
        "Embedding reports",
        "Developer APIs",
        "App-owns-data",
        "User-owns-data"
      ]
    },
    {
      id: 31,
      title: "Mobile Reporting",
      level: "EXPERT",
      milestone: "UX",
      estimatedWeeks: 1,
      tags: ["Mobile"],
      projects: ["Mobile-optimized report"],
      topics: [
        "Mobile apps",
        "Mobile-optimized layouts",
        "Responsive design"
      ]
    },
    {
      id: 32,
      title: "Automation",
      level: "EXPERT",
      milestone: "Automation",
      estimatedWeeks: 1,
      tags: ["Automation"],
      projects: ["Automate refresh workflow"],
      topics: [
        "Power Automate",
        "Scheduled refresh",
        "Event-driven workflows"
      ]
    },
    {
      id: 33,
      title: "Monitoring",
      level: "EXPERT",
      milestone: "Enterprise BI",
      estimatedWeeks: 1,
      tags: ["Monitoring"],
      projects: ["Build usage dashboard"],
      topics: [
        "Audit logs",
        "Usage analytics",
        "Dataset health",
        "Capacity monitoring"
      ]
    },
    {
      id: 34,
      title: "Data Analytics Use Cases",
      level: "EXPERT",
      milestone: "Real World",
      estimatedWeeks: 1,
      tags: ["Projects"],
      projects: [
        "Sales dashboard",
        "Finance dashboard",
        "Retention analysis",
        "Forecasting model"
      ],
      topics: [
        "Sales & Marketing analytics",
        "Financial dashboards",
        "Retention analysis",
        "Growth metrics",
        "Forecasting dashboards"
      ]
    }
  ]
};