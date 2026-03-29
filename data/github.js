module.exports = {
  id: "github",
  label: "GitHub",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg",
  category: "DEVELOPMENT",
  subtitle: "Code Hosting & Team Collaboration",
  duration: "~6-8 weeks",
  color: "#24292f",
  colorRgb: "36,41,47",
  description: "Practical GitHub roadmap covering repositories, pull requests, collaboration workflows, project management, automation, and team-scale development practices.",
  phases: [
    {
      id: 1,
      title: "GitHub Foundations",
      level: "BEGINNER",
      topics: ["What is GitHub", "Git vs GitHub", "Accounts and profiles", "Public vs private repositories", "GitHub interface", "Core collaboration model"]
    },
    {
      id: 2,
      title: "Repositories and Setup",
      level: "BEGINNER",
      topics: ["Creating repositories", "README and license", ".gitignore", "Repository visibility", "Cloning repositories", "Repository settings basics"]
    },
    {
      id: 3,
      title: "Working with Branches",
      level: "BEGINNER",
      topics: ["Default branch", "Feature branches", "Branch naming", "Protecting main branch", "Branch-based development", "Syncing branches"]
    },
    {
      id: 4,
      title: "Commits and Push Workflow",
      level: "BEGINNER",
      topics: ["Local changes to GitHub", "Push and pull", "Syncing remote state", "Commit hygiene", "Updating branches", "Remote collaboration basics"]
    },
    {
      id: 5,
      title: "Pull Requests",
      level: "INTERMEDIATE",
      topics: ["Creating pull requests", "PR descriptions", "Review flow", "Merging options", "Draft PRs", "PR etiquette"]
    },
    {
      id: 6,
      title: "Code Reviews",
      level: "INTERMEDIATE",
      topics: ["Review comments", "Suggested changes", "Approvals", "Requesting changes", "Resolving conversations", "Constructive review habits"]
    },
    {
      id: 7,
      title: "Issues and Project Tracking",
      level: "INTERMEDIATE",
      topics: ["Creating issues", "Labels", "Milestones", "Assignees", "Issue templates", "Project boards"]
    },
    {
      id: 8,
      title: "Collaboration Models",
      level: "INTERMEDIATE",
      topics: ["Fork-based workflow", "Internal team workflow", "Open-source contribution flow", "Repository roles", "Team permissions", "Cross-repo collaboration"]
    },
    {
      id: 9,
      title: "GitHub Actions Basics",
      level: "ADVANCED",
      topics: ["What is GitHub Actions", "Workflow files", "Events and triggers", "Jobs and steps", "Runners", "CI basics"]
    },
    {
      id: 10,
      title: "Automation and CI/CD",
      level: "ADVANCED",
      topics: ["Test pipelines", "Build automation", "Deployment workflows", "Secrets in Actions", "Artifacts", "Release automation"]
    },
    {
      id: 11,
      title: "Security and Governance",
      level: "ADVANCED",
      topics: ["Branch protection rules", "Required checks", "CODEOWNERS", "Dependabot awareness", "Secrets management", "Access control"]
    },
    {
      id: 12,
      title: "Releases and Packages",
      level: "ADVANCED",
      topics: ["Tags and releases", "Release notes", "GitHub Packages", "Versioning strategy", "Binary artifacts", "Distribution workflows"]
    },
    {
      id: 13,
      title: "Advanced Repository Operations",
      level: "EXPERT",
      topics: ["Templates", "Discussions", "Wikis", "Monorepo collaboration", "Repository maintenance", "Archival and transfer"]
    },
    {
      id: 14,
      title: "Open Source and Team Practices",
      level: "EXPERT",
      topics: ["Contribution guidelines", "Community health files", "Triage practices", "Maintainer workflows", "Documentation-first collaboration", "Scaling team processes"]
    },
    {
      id: 15,
      title: "Real-world Projects",
      level: "EXPERT",
      topics: ["Team repo with PR workflow", "Action-based CI pipeline", "Release-managed library", "Open-source contribution practice", "Project board-driven delivery", "Production-grade collaboration setup"]
    }
  ]
};
