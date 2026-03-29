module.exports = {
  id: "git",
  label: "Git",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
  category: "DEVELOPMENT",
  subtitle: "Version Control & Collaboration",
  duration: "~4 weeks",
  color: "#f05032",
  colorRgb: "240,80,50",
  description: "Master Git and GitHub to track changes, collaborate with teams, and manage project history like a professional developer.",
  phases: [
    {
      id: 1, title: "Fundamentals", level: "BEGINNER",
      topics: ["What is Version Control", "Importance", "Centralized vs Distributed", "Git architecture", "Workflow overview"]
    },
    {
      id: 2, title: "Git Setup", level: "BEGINNER",
      topics: ["Installing Git", "git config (user.name, user.email)", "--global vs --local", "Configuration files"]
    },
    {
      id: 3, title: "Your First Repo", level: "BEGINNER",
      topics: ["git init", "git clone", "Local vs Remote focus"]
    },
    {
      id: 4, title: "File Lifecycle", level: "BEGINNER",
      topics: ["Working Directory", "Staging Area (Index)", "Local Repo", "Untracked vs Modified vs Staged vs Committed"]
    },
    {
      id: 5, title: "Basic Commands", level: "BEGINNER",
      topics: ["git status", "git add", "git commit", "git log", "git diff", "Commit messages"]
    },
    {
      id: 6, title: "Branching Basics", level: "INTERMEDIATE",
      topics: ["What are branches", "git branch", "git checkout", "git switch", "Default branch concepts"]
    },
    {
      id: 7, title: "Branch Management", level: "INTERMEDIATE",
      topics: ["Creating branches", "Deleting branches (-d)", "Renaming branches (-m)", "Listing branches"]
    },
    {
      id: 8, title: "Merging", level: "INTERMEDIATE",
      topics: ["Fast-forward merge", "Three-way merge", "Merge conflicts", "Conflict resolution", "git merge"]
    },
    {
      id: 9, title: "Rebasing", level: "INTERMEDIATE",
      topics: ["What is rebasing", "Rebase vs Merge", "git rebase", "Rewriting history basics"]
    },
    {
      id: 10, title: "Undoing Changes", level: "INTERMEDIATE",
      topics: ["git reset (--soft, --hard)", "git revert", "git restore", "Recovering deleted files"]
    },
    {
      id: 11, title: "History & Logs", level: "INTERMEDIATE",
      topics: ["Viewing commit history", "Filtering logs", "git show", "git blame", "Commit graphs"]
    },
    {
      id: 12, title: "Remotes", level: "ADVANCED",
      topics: ["git remote add", "git fetch", "git push", "git pull", "Tracking branches"]
    },
    {
      id: 13, title: "GitHub Fundamentals", level: "ADVANCED",
      topics: ["Creating account", "Public vs Private", "Interface overview", "Repository settings"]
    },
    {
      id: 14, title: "GitHub Collab", level: "ADVANCED",
      topics: ["Pull Requests", "Code Reviews", "Merging PRs", "Branch Protection", "Forking vs Cloning"]
    },
    {
      id: 15, title: "GitHub Management", level: "ADVANCED",
      topics: ["Creating repos", "Permissions", "README.md", "License setup"]
    },
    {
      id: 16, title: "GitHub Issues", level: "ADVANCED",
      topics: ["Issue tracking", "Labels", "Milestones", "Project boards"]
    },
    {
      id: 17, title: "GitHub Actions", level: "ADVANCED",
      topics: ["CI/CD fundamentals", "Workflows", "Automation pipelines", "YAML configuration"]
    },
    {
      id: 18, title: "Tags & Releases", level: "ADVANCED",
      topics: ["git tag", "Annotated tags", "Version tagging", "GitHub releases"]
    },
    {
      id: 19, title: "Git Stashing", level: "ADVANCED",
      topics: ["git stash", "git stash pop", "git stash list", "Saving progress"]
    },
    {
      id: 20, title: "Submodules", level: "EXPERT",
      topics: ["What are submodules", "Adding submodules", "Updating & Managing"]
    },
    {
      id: 21, title: "Security", level: "EXPERT",
      topics: ["SSH authentication", "GPG signing", "Personal Access Tokens", "Secrets management"]
    },
    {
      id: 22, title: "Best Practices", level: "EXPERT",
      topics: ["Atomic commits", "Branch naming", "Code review etiquette", "Clean history (rebase)"]
    },
    {
      id: 23, title: "Data Analytics Context", level: "EXPERT",
      topics: ["Versioning Notebooks (nbstripout)", "Versioning Datasets (DVC basics)", "Collaboration on models"]
    },
    {
      id: 24, title: "Advanced Workflows", level: "EXPERT",
      topics: ["Git Flow", "GitHub Flow", "Feature Branch workflow", "Forking workflow"]
    },
    {
      id: 25, title: "Troubleshooting", level: "EXPERT",
      topics: ["Detached HEAD", "Reflog", "Interactive rebase (-i)", "Amending commits"]
    }
  ]
};
