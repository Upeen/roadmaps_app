module.exports = {
  id: "python",
  label: "Python",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
  category: "DEVELOPMENT",
  subtitle: "Python for Data Analytics & ML",
  duration: "~20 weeks",
  color: "#ffd43b",
  colorRgb: "255,212,59",
  description: "From core syntax to advanced data science, machine learning, and professional software development patterns.",
  phases: [
    {
      id: 1, title: "Python Fundamentals", level: "BEGINNER",
      topics: ["What is Python", "History & Versions", "Installing Python", "Running Programs", "Interpreter vs Scripts", "Syntax & Indentation", "Comments", "Keywords & Identifiers"]
    },
    {
      id: 2, title: "Development Environment", level: "BEGINNER",
      topics: ["pip manager", "Virtual environments (venv/conda)", "Jupyter Notebook / Lab", "Google Colab", "VS Code / PyCharm setup", "Python REPL"]
    },
    {
      id: 3, title: "Variables & Data Types", level: "BEGINNER",
      topics: ["Variables", "Naming conventions", "Dynamic typing", "Integer / Float / Complex", "Boolean / String", "NoneType"]
    },
    {
      id: 4, title: "Operators", level: "BEGINNER",
      topics: ["Arithmetic (+, -, *, /, //, %, **)", "Comparison (==, !=, >, <)", "Logical (AND, OR, NOT)", "Assignment", "Bitwise", "Membership & Identity"]
    },
    {
      id: 5, title: "Type Conversion", level: "BEGINNER",
      topics: ["Implicit conversion", "Explicit (int, float, str, bool)", "Collection casting (list, tuple, set)"]
    },
    {
      id: 6, title: "Input and Output", level: "BEGINNER",
      topics: ["input()", "print()", "f-strings", "Formatted output", "String formatting"]
    },
    {
      id: 7, title: "Control Flow", level: "BEGINNER",
      topics: ["Conditional (if, elif, else)", "Nested conditions", "for loops", "while loops", "break / continue / pass"]
    },
    {
      id: 8, title: "Functions", level: "BEGINNER",
      topics: ["Defining functions", "Positional & Keyword args", "Default parameters", "*args & **kwargs", "Return values", "Lambda & Recursive functions"]
    },
    {
      id: 9, title: "Lists & Tuples", level: "BEGINNER",
      topics: ["Indexing & Slicing", "List methods", "Iteration", "List comprehensions", "Tuple unpacking", "Immutable sequences"]
    },
    {
      id: 10, title: "Sets & Dictionaries", level: "BEGINNER",
      topics: ["Set operations (Union, Intersection)", "Dictionary key-value pairs", "Dict methods", "Nested dictionaries", "Iteration patterns"]
    },
    {
      id: 11, title: "Strings Mastery", level: "BEGINNER",
      topics: ["String immutability", "Advanced slicing", "split / join / replace", "strip / lower / upper", "find / count", "Raw strings"]
    },
    {
      id: 12, title: "File Handling", level: "INTERMEDIATE",
      topics: ["Opening files", "Read/Write/Append modes", "CSV handling", "JSON files", "File paths (pathlib)"]
    },
    {
      id: 13, title: "Exception Handling", level: "INTERMEDIATE",
      topics: ["try / except / else / finally", "Multiple exceptions", "Custom exceptions", "Raising exceptions"]
    },
    {
      id: 14, title: "Modules & Packages", level: "INTERMEDIATE",
      topics: ["Importing modules", "Standard library (math, random, datetime)", "Creating packages", "__name__ variable", "Package management"]
    },
    {
      id: 15, title: "OOP: Basics", level: "INTERMEDIATE",
      topics: ["Classes & Objects", "Attributes & Methods", "Constructors (__init__)", "Self keyword"]
    },
    {
      id: 16, title: "OOP: Advanced", level: "INTERMEDIATE",
      topics: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction", "Class vs Static methods", "Method overriding"]
    },
    {
      id: 17, title: "Functional Programming", level: "INTERMEDIATE",
      topics: ["map()", "filter()", "reduce()", "Higher-order functions", "Partial functions"]
    },
    {
      id: 18, title: "Iterators & Generators", level: "INTERMEDIATE",
      topics: ["Iterable objects", "__iter__ & __next__", "Generators", "yield keyword", "Generator expressions"]
    },
    {
      id: 19, title: "Decorators", level: "ADVANCED",
      topics: ["Function decorators", "Class decorators", "Decorator chaining", "Wrappers"]
    },
    {
      id: 20, title: "Context Managers", level: "ADVANCED",
      topics: ["with statement", "Custom context managers", "Resource management"]
    },
    {
      id: 21, title: "Regular Expressions", level: "ADVANCED",
      topics: ["re module", "Pattern matching", "Searching & Extracting", "Text parsing"]
    },
    {
      id: 22, title: "NumPy Computing", level: "ADVANCED",
      topics: ["Arrays creation", "Indexing & Slicing", "Broadcasting", "Mathematical operations", "Linear algebra"]
    },
    {
      id: 23, title: "Pandas: DataFrames", level: "ADVANCED",
      topics: ["Series & DataFrames", "Reading CSV/Excel/SQL", "Selecting & Filtering", "Sorting & Grouping", "Aggregations"]
    },
    {
      id: 24, title: "Pandas: Data Cleaning", level: "ADVANCED",
      topics: ["Missing values", "Duplicate handling", "Type conversion", "Merge / Join / Concatenate", "Pivot tables"]
    },
    {
      id: 25, title: "Data Visualization", level: "ADVANCED",
      topics: ["Matplotlib charts", "Seaborn statistical plots", "Plotly interactive visuals", "Dashboard integration"]
    },
    {
      id: 26, title: "Exploratory Data Analysis", level: "ADVANCED",
      topics: ["Data summarization", "Correlation analysis", "Distribution analysis", "Pattern detection"]
    },
    {
      id: 27, title: "Data Wrangling", level: "ADVANCED",
      topics: ["Normalization", "Feature engineering", "Outlier detection", "Validation"]
    },
    {
      id: 28, title: "Databases & SQL", level: "ADVANCED",
      topics: ["sqlite3 / psycopg2", "mysql-connector", "SQLAlchemy", "Executing queries"]
    },
    {
      id: 29, title: "APIs & Data Collection", level: "ADVANCED",
      topics: ["REST APIs", "HTTP requests library", "JSON parsing", "API authentication"]
    },
    {
      id: 30, title: "Web Scraping", level: "ADVANCED",
      topics: ["BeautifulSoup", "Scrapy", "Selenium", "HTML parsing"]
    },
    {
      id: 31, title: "Machine Learning (ML)", level: "EXPERT",
      topics: ["scikit-learn basics", "Regression & Classification", "Clustering", "Model training & evaluation"]
    },
    {
      id: 32, title: "Big Data Processing", level: "EXPERT",
      topics: ["Distributed computing", "PySpark", "Dask"]
    },
    {
      id: 33, title: "Optimization & Automation", level: "EXPERT",
      topics: ["Vectorization", "Profiling code", "Scheduling scripts (cron)", "Task automation"]
    },
    {
      id: 34, title: "Testing & Debugging", level: "EXPERT",
      topics: ["Unit testing", "pytest", "doctest", "Debugging techniques"]
    },
    {
      id: 35, title: "Deployment & Git", level: "EXPERT",
      topics: ["requirements.txt", "Docker basics", "Git / GitHub workflows", "CI/CD integration"]
    }
  ]
};
