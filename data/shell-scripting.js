module.exports = {
  id: "shell-scripting",
  label: "Shell Scripting",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bash/bash-original.svg",
  category: "DATA ENGINEERING",
  subtitle: "CLI Automation & System Scripting",
  duration: "~8-10 weeks",
  color: "#4eaa25",
  colorRgb: "78,170,37",
  description: "Practical shell scripting roadmap covering command-line fluency, Bash scripting, automation, text processing, scheduling, and production-safe operations.",
  phases: [
    {
      id: 1,
      title: "Shell Fundamentals",
      level: "BEGINNER",
      topics: ["What is a shell", "Shell vs terminal", "Common shells", "Commands and arguments", "PATH concept", "CLI mindset"]
    },
    {
      id: 2,
      title: "Filesystem Navigation",
      level: "BEGINNER",
      topics: ["pwd", "ls", "cd", "mkdir and rm basics", "cp and mv", "Relative vs absolute paths"]
    },
    {
      id: 3,
      title: "Files, Permissions, and Processes",
      level: "BEGINNER",
      topics: ["cat, less, head, tail", "chmod basics", "File ownership", "ps and top", "kill signals", "Background processes"]
    },
    {
      id: 4,
      title: "Pipes and Redirection",
      level: "BEGINNER",
      topics: ["stdin, stdout, stderr", "Pipes", "Output redirection", "Appending output", "Error redirection", "Chaining commands"]
    },
    {
      id: 5,
      title: "Text Processing Tools",
      level: "BEGINNER",
      topics: ["grep", "sed", "awk", "sort", "uniq", "cut and tr"]
    },
    {
      id: 6,
      title: "Script Basics",
      level: "INTERMEDIATE",
      topics: ["Shebang", "Creating .sh files", "Executing scripts", "Comments and formatting", "Variables", "Exit codes"]
    },
    {
      id: 7,
      title: "Input, Arguments, and Environment",
      level: "INTERMEDIATE",
      topics: ["Positional parameters", "$@", "$#", "read command", "Environment variables", "export", "Configuration via env vars"]
    },
    {
      id: 8,
      title: "Control Flow",
      level: "INTERMEDIATE",
      topics: ["if statements", "case statements", "for loops", "while loops", "test and [[ ]]", "Branching patterns"]
    },
    {
      id: 9,
      title: "Functions and Reuse",
      level: "INTERMEDIATE",
      topics: ["Defining functions", "Function parameters", "Return codes", "Reusable script modules", "Sourcing files", "Organizing scripts"]
    },
    {
      id: 10,
      title: "Working with Data and Files",
      level: "INTERMEDIATE",
      topics: ["Parsing CSV-like text", "Reading line by line", "Generating reports", "File iteration", "Pattern matching", "Batch renaming"]
    },
    {
      id: 11,
      title: "Robust Scripting Practices",
      level: "ADVANCED",
      topics: ["set -euo pipefail", "Input validation", "Safe quoting", "Handling spaces in paths", "Defensive scripting", "Portable command usage"]
    },
    {
      id: 12,
      title: "Debugging and Testing",
      level: "ADVANCED",
      topics: ["bash -x", "Echo-based debugging", "Logging patterns", "ShellCheck awareness", "Testing scripts safely", "Common script bugs"]
    },
    {
      id: 13,
      title: "Automation and Scheduling",
      level: "ADVANCED",
      topics: ["cron basics", "Scheduled jobs", "Log rotation awareness", "Backup scripts", "Deployment helpers", "Routine maintenance automation"]
    },
    {
      id: 14,
      title: "Networking and System Tasks",
      level: "ADVANCED",
      topics: ["curl", "wget", "SSH basics", "scp and rsync", "Service checks", "Remote automation concepts"]
    },
    {
      id: 15,
      title: "Shell in Data and DevOps Workflows",
      level: "EXPERT",
      topics: ["ETL helper scripts", "Log parsing", "Docker and CI wrappers", "Environment bootstrap scripts", "Monitoring helpers", "Pipeline glue code"]
    },
    {
      id: 16,
      title: "Production Script Patterns",
      level: "EXPERT",
      topics: ["Idempotent scripts", "Retry logic", "Alerting and notifications", "Cleanup jobs", "Secure secret usage", "Operational runbooks"]
    }
  ]
};
