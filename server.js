const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const chokidar = require('chokidar');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const CATEGORY_ORDER = [
  'DATA SCIENCE',
  'BIG DATA',
  'DATA ENGINEERING',
  'BI & ANALYTICS',
  'AI & ML',
  'DEVELOPMENT'
];

const ROADMAP_META = {
  sql: {
    category: 'DATA SCIENCE',
    overview: 'Core querying, relational modeling, and analytical SQL patterns used across analytics, experimentation, and warehouse-first teams.',
    prerequisites: ['Basic spreadsheet usage', 'Comfort with tabular data', 'Interest in analysis and reporting'],
    toolbox: ['PostgreSQL', 'MySQL', 'DuckDB', 'dbt-ready SQL workflows'],
    focusAreas: ['Analytics queries', 'Data modeling', 'Window functions', 'Performance tuning'],
    jobRoles: [
      { title: 'Data Analyst', summary: 'Build dashboards, KPI layers, retention analyses, and ad hoc business reporting.' },
      { title: 'Analytics Engineer', summary: 'Model trusted warehouse datasets and productionize reusable SQL transformations.' },
      { title: 'Product Analyst', summary: 'Measure experiments, funnels, and product usage at scale.' }
    ]
  },
  git: {
    category: 'DEVELOPMENT',
    overview: 'Git is the foundation for version control, safe experimentation, code history, and collaborative software delivery across teams of any size.',
    prerequisites: ['Basic file and folder usage', 'Comfort editing text files', 'Interest in collaboration and change tracking'],
    toolbox: ['git CLI', 'Branches', 'Commits', 'Remotes'],
    focusAreas: ['Version control', 'Branching', 'History management', 'Team workflows'],
    jobRoles: [
      { title: 'Software Developer', summary: 'Use Git daily for feature work, reviews, collaboration, and clean code history.' },
      { title: 'Data Engineer', summary: 'Version pipelines, SQL models, notebooks, and infrastructure code safely across environments.' },
      { title: 'DevOps Engineer', summary: 'Manage infrastructure-as-code, release workflows, and collaborative operational changes.' }
    ]
  },
  github: {
    category: 'DEVELOPMENT',
    overview: 'GitHub extends Git with repository hosting, pull requests, project management, automation, and the review workflows modern teams depend on.',
    prerequisites: ['Basic Git familiarity helps', 'Interest in collaboration workflows', 'Willingness to work with branches and pull requests'],
    toolbox: ['Repositories', 'Pull Requests', 'Issues', 'GitHub Actions'],
    focusAreas: ['Code collaboration', 'Review workflows', 'Project tracking', 'Automation'],
    jobRoles: [
      { title: 'Software Engineer', summary: 'Collaborate through pull requests, reviews, issues, releases, and repository-based delivery workflows.' },
      { title: 'Open Source Contributor', summary: 'Navigate forks, issues, contribution flows, and maintainer-friendly collaboration practices.' },
      { title: 'Engineering Manager or Tech Lead', summary: 'Use GitHub workflows, protections, and project tools to guide team execution and code quality.' }
    ]
  },
  python: {
    category: 'DATA SCIENCE',
    overview: 'Python remains the execution layer for notebooks, modeling, automation, APIs, and ML pipelines across modern data teams.',
    prerequisites: ['Basic programming mindset', 'Command-line familiarity helps', 'Willingness to practice small scripts'],
    toolbox: ['Jupyter', 'Pandas', 'NumPy', 'FastAPI'],
    focusAreas: ['Data wrangling', 'Automation', 'Notebook workflows', 'ML ecosystem'],
    jobRoles: [
      { title: 'Data Scientist', summary: 'Explore data, prototype features, and train statistical or ML models.' },
      { title: 'Machine Learning Engineer', summary: 'Package training and inference logic into production systems.' },
      { title: 'Data Engineer', summary: 'Automate ingestion, validation, and pipeline tasks using Python services.' }
    ]
  },
  statistics: {
    category: 'DATA SCIENCE',
    overview: 'Statistics turns raw data into defendable decisions through estimation, experimentation, causality, and uncertainty-aware reasoning.',
    prerequisites: ['Basic algebra', 'Comfort reading charts', 'Interest in inference and experimentation'],
    toolbox: ['SciPy', 'statsmodels', 'Jupyter', 'A/B testing platforms'],
    focusAreas: ['Probability', 'Hypothesis testing', 'Regression', 'Experimental design'],
    jobRoles: [
      { title: 'Experimentation Analyst', summary: 'Design tests, validate significance, and explain impacts to business teams.' },
      { title: 'Data Scientist', summary: 'Choose robust methods, evaluate models, and quantify uncertainty.' },
      { title: 'Quant Analyst', summary: 'Apply modeling and inference to forecasting, risk, and decision systems.' }
    ]
  },
  ml: {
    category: 'AI & ML',
    overview: 'This roadmap is focused on production-oriented machine learning engineering, not just model theory.',
    prerequisites: ['Python fundamentals', 'Basic statistics', 'Comfort with model evaluation'],
    toolbox: ['scikit-learn', 'PyTorch', 'TensorFlow', 'MLflow'],
    focusAreas: ['Feature engineering', 'Modeling', 'Evaluation', 'Deployment'],
    jobRoles: [
      { title: 'Machine Learning Engineer', summary: 'Ship training and inference services with monitoring and lifecycle controls.' },
      { title: 'Applied Scientist', summary: 'Tune models for ranking, personalization, forecasting, and decision systems.' },
      { title: 'AI Platform Engineer', summary: 'Build reusable infrastructure for feature, model, and experimentation workflows.' }
    ]
  },
  'ai-ml': {
    category: 'AI & ML',
    overview: 'An end-to-end AI roadmap spanning ML foundations, deep learning, generative AI, MLOps, and applied system design.',
    prerequisites: ['Python proficiency', 'Math for ML basics', 'Comfort with data workflows'],
    toolbox: ['PyTorch', 'Transformers', 'MLflow', 'Vector databases'],
    focusAreas: ['Deep learning', 'Generative AI', 'Model ops', 'Applied AI products'],
    jobRoles: [
      { title: 'AI Engineer', summary: 'Integrate LLMs, retrieval, model evaluation, and product workflows.' },
      { title: 'ML Engineer', summary: 'Own model training, deployment, and model-quality operations.' },
      { title: 'Applied AI Scientist', summary: 'Design solution patterns for NLP, vision, recommendation, and GenAI use cases.' }
    ]
  },
  spark: {
    category: 'BIG DATA',
    overview: 'Apache Spark is the standard distributed compute engine for batch analytics, streaming pipelines, and large-scale data transformation.',
    prerequisites: ['SQL basics', 'Python or Scala familiarity', 'Understanding of data partitions and files'],
    toolbox: ['PySpark', 'Spark SQL', 'Delta Lake', 'Kafka'],
    focusAreas: ['Distributed transformations', 'Structured streaming', 'Optimization', 'Lakehouse processing'],
    jobRoles: [
      { title: 'Big Data Engineer', summary: 'Build large-scale ETL, quality, and transformation jobs over distributed data.' },
      { title: 'Data Platform Engineer', summary: 'Optimize clusters, storage patterns, and high-throughput pipeline execution.' },
      { title: 'Streaming Engineer', summary: 'Implement event-time processing and near-real-time analytics systems.' }
    ]
  },
  kafka: {
    category: 'BIG DATA',
    overview: 'Kafka powers durable event streams, ingestion backbones, and asynchronous data movement for streaming-first architectures.',
    prerequisites: ['Basic networking ideas', 'Understanding of producers and consumers', 'Interest in streaming pipelines'],
    toolbox: ['Kafka Brokers', 'Kafka Connect', 'Kafka Streams', 'Schema Registry'],
    focusAreas: ['Event streaming', 'Partitions and replication', 'Connectors', 'Realtime ingestion'],
    jobRoles: [
      { title: 'Streaming Data Engineer', summary: 'Design real-time ingestion pipelines and topic-based integration patterns.' },
      { title: 'Platform Engineer', summary: 'Operate clusters, quotas, security, and streaming infrastructure reliability.' },
      { title: 'Integration Engineer', summary: 'Move events between services, warehouses, and data lakes safely.' }
    ]
  },
  airflow: {
    category: 'DATA ENGINEERING',
    overview: 'Airflow remains a common orchestration layer for scheduled ingestion, transformations, quality checks, and platform operations.',
    prerequisites: ['Python basics', 'Understanding of ETL/ELT', 'Comfort with scheduling concepts'],
    toolbox: ['Airflow DAGs', 'Docker', 'Executors', 'Cloud secrets backends'],
    focusAreas: ['Orchestration', 'Scheduling', 'Data quality gates', 'Operational visibility'],
    jobRoles: [
      { title: 'Data Engineer', summary: 'Coordinate batch pipelines, warehouse loads, and upstream dependency management.' },
      { title: 'Analytics Engineer', summary: 'Schedule transformations, tests, and freshness workflows.' },
      { title: 'Data Platform Engineer', summary: 'Operate orchestrators with observability, governance, and reliability controls.' }
    ]
  },
  n8n: {
    category: 'DATA ENGINEERING',
    overview: 'n8n is a flexible workflow automation platform for integrating apps, APIs, notifications, and lightweight data movement with visual workflows.',
    prerequisites: ['Basic API awareness', 'Comfort with JSON-style data', 'Interest in automation and integrations'],
    toolbox: ['n8n workflows', 'Webhooks', 'HTTP Request node', 'Docker deployment'],
    focusAreas: ['Workflow automation', 'App integrations', 'Data transformation', 'Operational automation'],
    jobRoles: [
      { title: 'Automation Engineer', summary: 'Build internal automations, approval flows, and cross-system integrations for business and ops teams.' },
      { title: 'Data Engineer', summary: 'Use n8n for lightweight ETL, webhook ingestion, and operational data workflows.' },
      { title: 'Solutions Engineer', summary: 'Connect external systems, APIs, and notifications into reliable automation pipelines.' }
    ]
  },
  databricks: {
    category: 'DATA ENGINEERING',
    overview: 'Databricks combines Spark, notebooks, Delta Lake, governance, and jobs into a managed lakehouse platform.',
    prerequisites: ['SQL proficiency', 'Python or Spark exposure', 'Basic cloud awareness'],
    toolbox: ['Delta Lake', 'Databricks SQL', 'Unity Catalog', 'MLflow'],
    focusAreas: ['Lakehouse workloads', 'Managed Spark', 'Data engineering', 'Collaborative analytics'],
    jobRoles: [
      { title: 'Databricks Engineer', summary: 'Build platform-native ETL, SQL, and ML workflows inside lakehouse environments.' },
      { title: 'Data Engineer', summary: 'Implement ingestion, transformations, and production jobs over Delta assets.' },
      { title: 'Analytics Engineer', summary: 'Model reliable datasets for BI and experimentation on managed compute.' }
    ]
  },
  bigquery: {
    category: 'DATA ENGINEERING',
    overview: 'BigQuery is Google Cloud\'s serverless analytical warehouse for large-scale SQL, cost-efficient processing, and modern ELT workflows.',
    prerequisites: ['SQL foundations', 'Warehouse concepts', 'Basic cloud platform awareness'],
    toolbox: ['BigQuery SQL', 'Partitioned tables', 'Scheduled queries', 'dbt or Dataform'],
    focusAreas: ['Serverless warehousing', 'Large-scale SQL analytics', 'Cost optimization', 'GCP-native data workflows'],
    jobRoles: [
      { title: 'Analytics Engineer', summary: 'Build curated warehouse models, marts, and governed SQL layers on BigQuery.' },
      { title: 'Data Engineer', summary: 'Design ingestion, transformation, and optimization workflows using BigQuery and GCP services.' },
      { title: 'BI Engineer', summary: 'Support dashboards, reporting systems, and business metrics with production-grade analytical datasets.' }
    ]
  },
  snowflake: {
    category: 'DATA ENGINEERING',
    overview: 'Snowflake is a cloud-native warehouse platform for analytics, data sharing, governance, and warehouse-first transformation patterns.',
    prerequisites: ['SQL foundations', 'Warehouse modeling basics', 'Interest in cloud analytics systems'],
    toolbox: ['Snowflake SQL', 'Streams & Tasks', 'Snowpipe', 'dbt'],
    focusAreas: ['Cloud warehousing', 'Data sharing', 'Performance optimization', 'Warehouse automation'],
    jobRoles: [
      { title: 'Analytics Engineer', summary: 'Model curated marts, semantic layers, and trusted warehouse datasets.' },
      { title: 'Data Engineer', summary: 'Build ingestion, transformations, and scheduling around Snowflake pipelines.' },
      { title: 'BI Engineer', summary: 'Optimize warehouse data for dashboards, KPI systems, and business reporting.' }
    ]
  },
  mongodb: {
    category: 'BIG DATA',
    overview: 'MongoDB is widely used for flexible document models, event-heavy systems, operational analytics, and semi-structured data products.',
    prerequisites: ['Basic database concepts', 'JSON familiarity', 'Understanding of indexing and queries'],
    toolbox: ['MongoDB Atlas', 'Compass', 'Aggregation framework', 'PyMongo or Mongoose'],
    focusAreas: ['Document modeling', 'Aggregation pipelines', 'Indexing', 'Scale-out design'],
    jobRoles: [
      { title: 'Backend Data Engineer', summary: 'Design semi-structured data stores that support analytics and product workflows.' },
      { title: 'Platform Engineer', summary: 'Operate replication, sharding, backup, and performance controls for MongoDB clusters.' },
      { title: 'Application Data Engineer', summary: 'Build event, catalog, content, and personalization data stores around document models.' }
    ]
  },
  cassandra: {
    category: 'BIG DATA',
    overview: 'Cassandra is used for globally distributed, write-heavy, highly available workloads where predictable scale matters.',
    prerequisites: ['Distributed systems curiosity', 'Basic NoSQL ideas', 'Understanding of partition keys'],
    toolbox: ['CQL', 'DataStax tooling', 'Replication settings', 'Compaction strategies'],
    focusAreas: ['Wide-column modeling', 'High write throughput', 'Multi-region resilience', 'Tuning'],
    jobRoles: [
      { title: 'Big Data Engineer', summary: 'Model high-volume operational data with partition-aware design patterns.' },
      { title: 'Platform Engineer', summary: 'Maintain cluster health, repair cycles, consistency, and throughput behavior.' },
      { title: 'IoT Data Engineer', summary: 'Use Cassandra for time-series and device-heavy ingestion systems.' }
    ]
  },
  graphdb: {
    category: 'BIG DATA',
    overview: 'Graph databases help teams model relationships, traversals, entity networks, lineage, and recommendation paths explicitly.',
    prerequisites: ['Basic database knowledge', 'Interest in relationship-heavy data', 'Curiosity about graph queries'],
    toolbox: ['Cypher', 'Gremlin', 'Neo4j patterns', 'Graph analytics'],
    focusAreas: ['Graph modeling', 'Traversal queries', 'Knowledge graphs', 'Relationship analytics'],
    jobRoles: [
      { title: 'Knowledge Graph Engineer', summary: 'Model entities, relationships, and domain graphs for search and reasoning.' },
      { title: 'Data Engineer', summary: 'Build graph pipelines, lineage systems, and relationship-driven analytics products.' },
      { title: 'Recommendation Engineer', summary: 'Use graph structures to power path-based discovery and personalization.' }
    ]
  },
  vectordb: {
    category: 'AI & ML',
    overview: 'Vector databases are central to retrieval-augmented generation, semantic search, embeddings-based matching, and AI memory systems.',
    prerequisites: ['Basic ML or embeddings familiarity', 'Interest in search systems', 'Understanding of metadata filters'],
    toolbox: ['Pinecone', 'Milvus', 'Weaviate', 'FAISS'],
    focusAreas: ['Embeddings', 'Approximate nearest neighbor search', 'RAG', 'Semantic retrieval'],
    jobRoles: [
      { title: 'AI Engineer', summary: 'Build retrieval systems for assistants, copilots, and semantic search products.' },
      { title: 'Search Engineer', summary: 'Tune relevance, indexing, filters, and latency across vector-backed ranking systems.' },
      { title: 'ML Platform Engineer', summary: 'Operationalize embedding generation, storage, and model-refresh workflows.' }
    ]
  },
  powerbi: {
    category: 'BI & ANALYTICS',
    overview: 'Power BI is used to publish interactive dashboards, operational reporting, semantic models, and business-ready analytics experiences.',
    prerequisites: ['Spreadsheet comfort', 'Basic SQL helps', 'Interest in dashboards and metrics'],
    toolbox: ['Power Query', 'DAX', 'Semantic models', 'Data gateways'],
    focusAreas: ['Reporting', 'Data modeling', 'DAX measures', 'Business storytelling'],
    jobRoles: [
      { title: 'BI Developer', summary: 'Build executive dashboards, self-service reporting, and governed KPI experiences.' },
      { title: 'Data Analyst', summary: 'Transform source data into decision-ready visual narratives and recurring reports.' },
      { title: 'Analytics Engineer', summary: 'Provide clean models and metrics layers that BI tools can consume reliably.' }
    ]
  },
  excel: {
    category: 'BI & ANALYTICS',
    overview: 'Excel still matters for ad hoc analysis, lightweight modeling, financial review, stakeholder delivery, and data validation loops.',
    prerequisites: ['General computer literacy', 'Comfort with spreadsheets', 'Patience for structured formulas'],
    toolbox: ['Formulas', 'Pivot tables', 'Power Query', 'Charts'],
    focusAreas: ['Analysis basics', 'Cleaning', 'Reporting', 'Decision support'],
    jobRoles: [
      { title: 'Business Analyst', summary: 'Perform reporting, reconciliations, quick models, and stakeholder-ready summaries.' },
      { title: 'Operations Analyst', summary: 'Use spreadsheets for day-to-day planning, tracking, and data QA tasks.' },
      { title: 'Finance Analyst', summary: 'Model metrics, scenarios, and recurring business reviews with spreadsheet workflows.' }
    ]
  },
  hadoop: {
    category: 'BIG DATA',
    overview: 'Hadoop remains foundational for understanding distributed storage, cluster-era batch processing, and the history behind modern data platforms.',
    prerequisites: ['Linux basics help', 'Distributed systems curiosity', 'Interest in storage architecture'],
    toolbox: ['HDFS', 'YARN', 'MapReduce', 'Hive ecosystem'],
    focusAreas: ['Distributed storage', 'Cluster compute', 'Batch processing', 'Legacy big-data architecture'],
    jobRoles: [
      { title: 'Big Data Engineer', summary: 'Operate or modernize Hadoop-era batch systems and storage-heavy data estates.' },
      { title: 'Platform Engineer', summary: 'Manage distributed storage, resource scheduling, and workload reliability.' },
      { title: 'Migration Engineer', summary: 'Move workloads from Hadoop stacks to modern lakehouse and warehouse platforms.' }
    ]
  },
  hive: {
    category: 'BIG DATA',
    overview: 'Hive provides SQL abstractions over Hadoop storage and remains useful for warehouse concepts, partitioning, and legacy platform support.',
    prerequisites: ['SQL fundamentals', 'Basic Hadoop awareness', 'Understanding of files and partitions'],
    toolbox: ['HiveQL', 'Metastore', 'Partitioned tables', 'ORC and Parquet'],
    focusAreas: ['SQL on distributed storage', 'Partition design', 'Warehouse semantics', 'Legacy platform interoperability'],
    jobRoles: [
      { title: 'Big Data SQL Engineer', summary: 'Write warehouse logic and optimize long-running distributed SQL workloads.' },
      { title: 'Data Engineer', summary: 'Maintain ETL and metastore-driven pipelines on Hadoop-based platforms.' },
      { title: 'Migration Specialist', summary: 'Translate Hive-era data models into Spark, Snowflake, or lakehouse-native systems.' }
    ]
  },
  dbt: {
    category: 'DATA ENGINEERING',
    overview: 'dbt is central to analytics engineering, transforming raw warehouse tables into tested, documented, business-ready models.',
    prerequisites: ['Strong SQL basics', 'Warehouse tables familiarity', 'Interest in versioned transformations'],
    toolbox: ['dbt models', 'Tests', 'Macros', 'Documentation and lineage'],
    focusAreas: ['Transformation-as-code', 'Data testing', 'Documentation', 'Warehouse modeling'],
    jobRoles: [
      { title: 'Analytics Engineer', summary: 'Own curated marts, metrics-ready models, tests, and documentation in the warehouse.' },
      { title: 'Data Engineer', summary: 'Collaborate on transformation layers, orchestration, and dependable modeling workflows.' },
      { title: 'BI Engineer', summary: 'Create trusted semantic-ready datasets for dashboards and reporting tools.' }
    ]
  },
  docker: {
    category: 'DATA ENGINEERING',
    overview: 'Docker is the default packaging layer for reproducible local environments, service delivery, self-hosted tools, and platform-ready application deployment.',
    prerequisites: ['CLI basics', 'Basic understanding of apps and processes', 'Interest in reproducible environments'],
    toolbox: ['Docker Engine', 'Dockerfiles', 'Docker Compose', 'Container registries'],
    focusAreas: ['Containers', 'Packaging', 'Local environments', 'Deployment workflows'],
    jobRoles: [
      { title: 'Platform Engineer', summary: 'Package services, standardize runtime environments, and support production deployment workflows.' },
      { title: 'Data Engineer', summary: 'Containerize pipelines, databases, orchestration tools, and repeatable development stacks.' },
      { title: 'DevOps Engineer', summary: 'Build image delivery, deployment automation, and environment consistency across teams.' }
    ]
  },
  'shell-scripting': {
    category: 'DATA ENGINEERING',
    overview: 'Shell scripting remains essential for automation, environment setup, operational glue code, scheduling, and quick system-side data tasks.',
    prerequisites: ['Basic computer literacy', 'Willingness to work in the terminal', 'Interest in automation'],
    toolbox: ['Bash', 'grep', 'sed', 'awk', 'cron'],
    focusAreas: ['CLI fluency', 'Automation', 'Text processing', 'Operational scripting'],
    jobRoles: [
      { title: 'Data Engineer', summary: 'Use shell scripts to coordinate jobs, transform files, move data, and automate platform tasks.' },
      { title: 'DevOps Engineer', summary: 'Automate deployments, health checks, maintenance jobs, and system routines from the command line.' },
      { title: 'Platform Support Engineer', summary: 'Write reliable scripts for diagnostics, environment setup, and operational workflows.' }
    ]
  },
  elk: {
    category: 'BIG DATA',
    overview: 'The ELK stack helps teams centralize logs, search operational events, troubleshoot incidents, and build observability workflows across distributed systems.',
    prerequisites: ['Basic Linux or system awareness', 'Interest in logs and troubleshooting', 'Familiarity with JSON helps'],
    toolbox: ['Elasticsearch', 'Logstash', 'Kibana', 'Beats or agents'],
    focusAreas: ['Centralized logging', 'Search', 'Observability', 'Operational analytics'],
    jobRoles: [
      { title: 'Observability Engineer', summary: 'Design logging pipelines, dashboards, and incident investigation workflows for production systems.' },
      { title: 'Platform Engineer', summary: 'Operate search and log infrastructure with retention, scale, and reliability controls.' },
      { title: 'Security or SOC Analyst', summary: 'Use log pipelines and dashboards to investigate events, anomalies, and operational alerts.' }
    ]
  }
};

const ROADMAP_ORDER = [
  'sql',
  'git',
  'github',
  'python',
  'statistics',
  'ml',
  'ai-ml',
  'spark',
  'kafka',
  'airflow',
  'n8n',
  'databricks',
  'bigquery',
  'snowflake',
  'docker',
  'shell-scripting',
  'mongodb',
  'cassandra',
  'graphdb',
  'vectordb',
  'hadoop',
  'elk',
  'hive',
  'dbt',
  'powerbi',
  'excel'
];

app.use(express.static(path.join(__dirname, 'public')));

function escapeSvg(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapLabel(label = '', maxLineLength = 14) {
  const words = String(label).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxLineLength || !current) {
      current = next;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines.slice(0, 2);
}

function buildRoadmapImage(roadmap) {
  const accent = roadmap.color || '#ffffff';
  const label = escapeSvg(roadmap.label || 'Roadmap');
  const subtitle = escapeSvg(roadmap.subtitle || roadmap.category || '');
  const category = escapeSvg(roadmap.category || '');
  const labelLines = wrapLabel(roadmap.label || 'Roadmap').map(line => escapeSvg(line));
  const highlights = (roadmap.focusAreas || roadmap.toolbox || [])
    .slice(0, 3)
    .map(item => escapeSvg(item))
    .join('  •  ');
  const labelMarkup = labelLines
    .map((line, index) => `<text x="88" y="${215 + index * 114}" fill="#ffffff" font-family="Bebas Neue, Impact, sans-serif" font-size="118" letter-spacing="1">${line}</text>`)
    .join('');
  const subtitleY = labelLines.length > 1 ? 380 : 312;
  const lineY = labelLines.length > 1 ? 434 : 366;
  const durationY = labelLines.length > 1 ? 504 : 436;
  const highlightsY = labelLines.length > 1 ? 566 : 512;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-label="${label}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#111111"/>
          <stop offset="100%" stop-color="#050505"/>
        </linearGradient>
        <radialGradient id="glow" cx="25%" cy="20%" r="85%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.9"/>
          <stop offset="55%" stop-color="${accent}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#bg)"/>
      <rect width="1200" height="675" fill="url(#glow)"/>
      <circle cx="980" cy="126" r="220" fill="${accent}" opacity="0.08"/>
      <circle cx="1090" cy="540" r="260" fill="${accent}" opacity="0.06"/>
      <rect x="58" y="54" width="1084" height="567" rx="34" fill="none" stroke="rgba(255,255,255,0.14)"/>
      <text x="88" y="116" fill="rgba(255,255,255,0.66)" font-family="DM Mono, monospace" font-size="30" letter-spacing="5">${category}</text>
      ${labelMarkup}
      <text x="88" y="${subtitleY}" fill="rgba(255,255,255,0.8)" font-family="DM Sans, sans-serif" font-size="34">${subtitle}</text>
      <line x1="88" y1="${lineY}" x2="440" y2="${lineY}" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="88" y="${durationY}" fill="rgba(255,255,255,0.84)" font-family="DM Sans, sans-serif" font-size="28">${escapeSvg(roadmap.duration || '')}</text>
      <text x="88" y="${highlightsY}" fill="rgba(255,255,255,0.64)" font-family="DM Mono, monospace" font-size="24">${highlights}</text>
      <g transform="translate(778,182)">
        <rect x="0" y="0" width="292" height="240" rx="28" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
        <rect x="30" y="34" width="232" height="16" rx="8" fill="${accent}" opacity="0.82"/>
        <rect x="30" y="82" width="168" height="16" rx="8" fill="rgba(255,255,255,0.92)"/>
        <rect x="30" y="126" width="208" height="16" rx="8" fill="rgba(255,255,255,0.72)"/>
        <rect x="30" y="170" width="132" height="16" rx="8" fill="rgba(255,255,255,0.52)"/>
      </g>
    </svg>
  `;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

function normalizeRoadmap(data) {
  const meta = ROADMAP_META[data.id] || {};
  const phases = Array.isArray(data.phases) ? data.phases : [];
  const spotlightTopics = phases.flatMap(phase => phase.topics || []).slice(0, 6);
  const phasePreview = phases.slice(0, 4).map(phase => phase.title);

  return {
    ...data,
    category: meta.category || data.category || 'DATA SCIENCE',
    overview: meta.overview || data.overview || data.description || '',
    prerequisites: meta.prerequisites || data.prerequisites || [],
    toolbox: meta.toolbox || data.toolbox || [],
    focusAreas: meta.focusAreas || data.focusAreas || [],
    jobRoles: meta.jobRoles || data.jobRoles || [],
    spotlightTopics: data.spotlightTopics || spotlightTopics,
    phasePreview: data.phasePreview || phasePreview,
    phases,
    totalTopics: phases.reduce((sum, phase) => sum + (phase.topics?.length || 0), 0),
    levels: [...new Set(phases.map(phase => phase.level).filter(Boolean))],
    image: data.image || buildRoadmapImage({
      ...data,
      category: meta.category || data.category || 'DATA SCIENCE',
      focusAreas: meta.focusAreas || data.focusAreas || [],
      toolbox: meta.toolbox || data.toolbox || []
    })
  };
}

function loadRoadmaps() {
  const files = fs.readdirSync(DATA_DIR).filter(file => file.endsWith('.js'));
  const roadmaps = [];

  for (const file of files) {
    const filePath = path.join(DATA_DIR, file);
    try {
      delete require.cache[require.resolve(filePath)];
      const data = require(filePath);
      const normalized = normalizeRoadmap(data);
      if (CATEGORY_ORDER.includes(normalized.category)) {
        roadmaps.push(normalized);
      }
    } catch (err) {
      console.error(`Error loading ${file}:`, err.message);
    }
  }

  roadmaps.sort((left, right) => {
    const leftIndex = ROADMAP_ORDER.indexOf(left.id);
    const rightIndex = ROADMAP_ORDER.indexOf(right.id);
    const orderedLeft = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex;
    const orderedRight = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex;

    if (orderedLeft !== orderedRight) {
      return orderedLeft - orderedRight;
    }

    const categoryDelta = CATEGORY_ORDER.indexOf(left.category) - CATEGORY_ORDER.indexOf(right.category);
    if (categoryDelta !== 0) {
      return categoryDelta;
    }

    return left.label.localeCompare(right.label);
  });

  return roadmaps;
}

app.get('/api/roadmaps', (req, res) => {
  try {
    const roadmaps = loadRoadmaps();
    res.json({ success: true, roadmaps, updatedAt: Date.now() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(msg);
    }
  });
}

const watcher = chokidar.watch(DATA_DIR, {
  persistent: true,
  ignoreInitial: true,
  awaitWriteFinish: { stabilityThreshold: 300, pollInterval: 100 }
});

watcher
  .on('change', filePath => {
    const fileName = path.basename(filePath);
    console.log(`Reloading changed roadmap: ${fileName}`);
    try {
      const roadmaps = loadRoadmaps();
      broadcast({ type: 'UPDATE', roadmaps, changedFile: fileName });
      console.log(`Broadcast sent to ${wss.clients.size} client(s)`);
    } catch (err) {
      console.error('Reload error:', err.message);
      broadcast({ type: 'ERROR', message: err.message });
    }
  })
  .on('add', filePath => {
    const fileName = path.basename(filePath);
    console.log(`New roadmap file detected: ${fileName}`);
    try {
      const roadmaps = loadRoadmaps();
      broadcast({ type: 'UPDATE', roadmaps, changedFile: fileName });
    } catch (err) {
      console.error('Add error:', err.message);
    }
  })
  .on('unlink', filePath => {
    const fileName = path.basename(filePath);
    console.log(`Roadmap removed: ${fileName}`);
    try {
      const roadmaps = loadRoadmaps();
      broadcast({ type: 'UPDATE', roadmaps, changedFile: fileName });
    } catch (err) {
      console.error('Remove error:', err.message);
    }
  });

wss.on('connection', ws => {
  console.log('Client connected');
  ws.on('close', () => console.log('Client disconnected'));
});

server.listen(PORT, () => {
  console.log(`\nDev Roadmaps running at http://localhost:${PORT}`);
  console.log(`Watching: ${DATA_DIR}`);
  console.log('WebSocket hot reload active\n');
  console.log('Edit any file in /data/ and the UI updates instantly.\n');
});
