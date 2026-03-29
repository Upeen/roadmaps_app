module.exports = {
  id: "sql",
  label: "SQL",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
  category: "DATA SCIENCE",
  subtitle: "Structured Query Language",
  duration: "~14 weeks",
  color: "#00d4ff",
  colorRgb: "0,212,255",
  description: "The standard language for querying, manipulating, and managing relational databases. Used by every data analyst on the planet.",
  phases: [
    {
      id: 1, title: "SQL Fundamentals", level: "BEGINNER",
      topics: ["What is SQL","History of SQL","SQL Standards","Relational Database Concepts","Tables, Rows & Columns","SQL Syntax Rules","SQL Keywords","SQL Statements","SQL Clauses","SQL Operators","SQL Data Types","SQL Comments","Case Sensitivity"]
    },
    {
      id: 2, title: "Database Concepts", level: "BEGINNER",
      topics: ["DBMS & RDBMS","Tables & Records","Fields & Attributes","Entities","Primary Key","Foreign Key","Composite Key","Candidate Key","Super Key","Surrogate Key","Constraints","One-to-One","One-to-Many","Many-to-Many","Referential Integrity","Data Integrity"]
    },
    {
      id: 3, title: "SQL Data Types", level: "BEGINNER",
      topics: ["INTEGER","SMALLINT","BIGINT","DECIMAL","FLOAT","DOUBLE","CHAR","VARCHAR","TEXT","DATE","TIME","TIMESTAMP","DATETIME","INTERVAL","BOOLEAN","Binary Types"]
    },
    {
      id: 4, title: "SQL Operators", level: "BEGINNER",
      topics: ["Arithmetic (+,-,*,/)","Comparison (=,!=,>,<)","AND / OR / NOT","IN & NOT IN","LIKE & ILIKE","BETWEEN","IS NULL","Bitwise Operators","Set Operators","String Operators"]
    },
    {
      id: 5, title: "DDL — Data Definition Language", level: "BEGINNER",
      topics: ["CREATE DATABASE","CREATE TABLE","ALTER TABLE","DROP TABLE","TRUNCATE TABLE","RENAME TABLE","PRIMARY KEY Constraint","FOREIGN KEY Constraint","UNIQUE","NOT NULL","CHECK","DEFAULT"]
    },
    {
      id: 6, title: "DML — Data Manipulation Language", level: "BEGINNER",
      topics: ["INSERT","INSERT INTO SELECT","UPDATE","DELETE","MERGE","UPSERT Concepts","Bulk Insert","Data Loading Techniques"]
    },
    {
      id: 7, title: "Data Query Language (DQL)", level: "BEGINNER",
      topics: ["SELECT Statement","Selecting Specific Columns","Selecting All Columns","DISTINCT","LIMIT","OFFSET","FETCH"]
    },
    {
      id: 8, title: "Filtering Data", level: "INTERMEDIATE",
      topics: ["WHERE Clause","Comparison Operators","Logical Operators","BETWEEN","IN / NOT IN","LIKE / ILIKE","Wildcards","IS NULL","IS NOT NULL"]
    },
    {
      id: 9, title: "Sorting Results", level: "INTERMEDIATE",
      topics: ["ORDER BY","ASC / DESC","Sorting by Multiple Columns","Sorting with Expressions"]
    },
    {
      id: 10, title: "Aggregate Functions", level: "INTERMEDIATE",
      topics: ["COUNT","SUM","AVG","MIN","MAX","STDDEV","VARIANCE","MEDIAN","PERCENTILE"]
    },
    {
      id: 11, title: "GROUP BY & HAVING", level: "INTERMEDIATE",
      topics: ["GROUP BY","GROUP BY Multiple Columns","Aggregation with GROUP BY","HAVING Clause","Filtering Aggregated Results"]
    },
    {
      id: 12, title: "Joins", level: "INTERMEDIATE",
      topics: ["INNER JOIN","LEFT JOIN","RIGHT JOIN","FULL OUTER JOIN","CROSS JOIN","SELF JOIN","NATURAL JOIN","Join Conditions","Multi-table Joins","Join Optimization"]
    },
    {
      id: 13, title: "Subqueries", level: "INTERMEDIATE",
      topics: ["Single-row Subqueries","Multi-row Subqueries","Correlated Subqueries","Nested Subqueries","Subqueries in SELECT","Subqueries in WHERE","Subqueries in FROM"]
    },
    {
      id: 14, title: "Common Table Expressions (CTE)", level: "INTERMEDIATE",
      topics: ["WITH Clause","Recursive CTE","Multiple CTEs","CTE vs Subqueries","Query Readability"]
    },
    {
      id: 15, title: "Window Functions", level: "ADVANCED",
      topics: ["OVER Clause","PARTITION BY","ORDER BY in Windows","ROW_NUMBER","RANK","DENSE_RANK","NTILE","LEAD","LAG","FIRST_VALUE","LAST_VALUE","SUM OVER","AVG OVER","COUNT OVER"]
    },
    {
      id: 16, title: "CASE Expressions", level: "INTERMEDIATE",
      topics: ["CASE WHEN","Conditional Logic","Derived Columns","Data Categorization"]
    },
    {
      id: 17, title: "String Functions", level: "INTERMEDIATE",
      topics: ["CONCAT","SUBSTRING","LENGTH","LOWER","UPPER","TRIM","REPLACE","POSITION","LEFT / RIGHT","LPAD / RPAD","Text Processing","Data Cleaning"]
    },
    {
      id: 18, title: "Date & Time Functions", level: "INTERMEDIATE",
      topics: ["CURRENT_DATE","CURRENT_TIME","CURRENT_TIMESTAMP","DATE_PART","EXTRACT","DATE_TRUNC","INTERVAL Calculations","Date Arithmetic"]
    },
    {
      id: 19, title: "Mathematical Functions", level: "INTERMEDIATE",
      topics: ["ROUND","CEILING","FLOOR","ABS","POWER","MOD","RANDOM"]
    },
    {
      id: 20, title: "Set Operations", level: "INTERMEDIATE",
      topics: ["UNION","UNION ALL","INTERSECT","EXCEPT","Combining Datasets","Comparing Query Results"]
    },
    {
      id: 21, title: "Views", level: "ADVANCED",
      topics: ["CREATE VIEW","Updating Views","Dropping Views","Materialized Views","Simplifying Complex Queries","Security Layers"]
    },
    {
      id: 22, title: "Indexing", level: "ADVANCED",
      topics: ["What is an Index","Clustered Index","Non-clustered Index","Composite Indexes","Unique Indexes","Index Optimization"]
    },
    {
      id: 23, title: "Transactions & ACID", level: "ADVANCED",
      topics: ["Transaction Concepts","BEGIN","COMMIT","ROLLBACK","SAVEPOINT","Atomicity","Consistency","Isolation","Durability"]
    },
    {
      id: 24, title: "Stored Procedures", level: "ADVANCED",
      topics: ["Stored Procedures","Procedure Parameters","Procedure Execution","Procedure Security"]
    },
    {
      id: 25, title: "User-Defined Functions", level: "ADVANCED",
      topics: ["Scalar Functions","Table-valued Functions","Function Parameters","Reusable Logic"]
    },
    {
      id: 26, title: "Temporary Tables", level: "ADVANCED",
      topics: ["Temporary Tables","Session Tables","Global Temporary Tables","Analytical Workflows"]
    },
    {
      id: 27, title: "Triggers", level: "ADVANCED",
      topics: ["BEFORE Triggers","AFTER Triggers","Row-level Triggers","Statement-level Triggers","Data Validation","Auditing"]
    },
    {
      id: 28, title: "Query Optimization", level: "EXPERT",
      topics: ["Query Execution Plans","Index Usage","Query Tuning","Join Optimization","Reducing Query Cost"]
    },
    {
      id: 29, title: "Data Security & Permissions", level: "EXPERT",
      topics: ["GRANT","REVOKE","Roles","User Privileges","Access Control"]
    },
    {
      id: 30, title: "SQL for Data Analytics", level: "EXPERT",
      topics: ["Cohort Analysis","Funnel Analysis","Retention Analysis","Customer Segmentation","Time-series Aggregation","KPI Calculations","Revenue Analysis","Growth Metrics"]
    }
  ]
};
