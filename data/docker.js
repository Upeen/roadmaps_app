module.exports = {
  id: "docker",
  label: "Docker",
  icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
  category: "DATA ENGINEERING",
  subtitle: "Containers & Application Packaging",
  duration: "~10-14 weeks",
  color: "#2496ed",
  colorRgb: "36,150,237",
  description: "Comprehensive Docker roadmap covering container fundamentals, images, networking, volumes, Compose, optimization, and production deployment patterns.",
  phases: [
    {
      id: 1,
      title: "Container Fundamentals",
      level: "BEGINNER",
      topics: ["What is Docker", "Containers vs virtual machines", "Images vs containers", "Docker architecture", "Why containers matter", "Common use cases"]
    },
    {
      id: 2,
      title: "Docker Installation and CLI",
      level: "BEGINNER",
      topics: ["Docker Desktop or Engine", "docker version", "docker info", "Running first container", "Container lifecycle", "CLI help"]
    },
    {
      id: 3,
      title: "Working with Images",
      level: "BEGINNER",
      topics: ["Pulling images", "Image tags", "docker images", "Layer concept", "Official images", "Image cleanup"]
    },
    {
      id: 4,
      title: "Running Containers",
      level: "BEGINNER",
      topics: ["docker run", "Detached vs interactive mode", "Container names", "Port publishing", "Environment variables", "Restart policies"]
    },
    {
      id: 5,
      title: "Dockerfiles",
      level: "INTERMEDIATE",
      topics: ["FROM, RUN, COPY, CMD", "ENTRYPOINT", "Build context", ".dockerignore", "Multi-stage builds", "Reusable image patterns"]
    },
    {
      id: 6,
      title: "Volumes and Persistent Data",
      level: "INTERMEDIATE",
      topics: ["Named volumes", "Bind mounts", "Data persistence", "Containerized databases", "Backup awareness", "Volume inspection"]
    },
    {
      id: 7,
      title: "Networking",
      level: "INTERMEDIATE",
      topics: ["Bridge network", "Host network", "Container-to-container communication", "DNS in Docker", "Exposing services", "Network troubleshooting"]
    },
    {
      id: 8,
      title: "Logs and Debugging",
      level: "INTERMEDIATE",
      topics: ["docker logs", "docker exec", "Inspecting containers", "Debug shells", "Resource visibility", "Common container failures"]
    },
    {
      id: 9,
      title: "Docker Compose",
      level: "ADVANCED",
      topics: ["Compose file structure", "Multi-service apps", "Service dependencies", "Networks and volumes in Compose", "Environment files", "Local development stacks"]
    },
    {
      id: 10,
      title: "Registries and Image Delivery",
      level: "ADVANCED",
      topics: ["Docker Hub", "Private registries", "Tagging strategy", "Pushing images", "Versioning images", "Registry authentication"]
    },
    {
      id: 11,
      title: "Security Basics",
      level: "ADVANCED",
      topics: ["Least privilege containers", "Non-root users", "Secrets handling", "Image scanning awareness", "Trusted base images", "Reducing attack surface"]
    },
    {
      id: 12,
      title: "Performance and Optimization",
      level: "ADVANCED",
      topics: ["Smaller images", "Layer caching", "Build speed optimization", "Resource limits", "Startup performance", "Efficient dependency management"]
    },
    {
      id: 13,
      title: "Docker in CI/CD",
      level: "ADVANCED",
      topics: ["Build pipelines", "Test containers", "Artifact delivery", "Release tagging", "Rollback-aware deployments", "Environment consistency"]
    },
    {
      id: 14,
      title: "Production Operations",
      level: "EXPERT",
      topics: ["Health checks", "Monitoring containers", "Log shipping", "Backup and recovery", "Deployment strategies", "Operational runbooks"]
    },
    {
      id: 15,
      title: "Orchestration Readiness",
      level: "EXPERT",
      topics: ["Compose vs Kubernetes", "Service discovery concepts", "Scaling containers", "Immutable delivery", "Stateful vs stateless services", "Platform handoff patterns"]
    },
    {
      id: 16,
      title: "Real-world Projects",
      level: "EXPERT",
      topics: ["Containerized API", "Data stack with Postgres and Airflow", "n8n self-hosted deployment", "ELK local stack", "CI-ready app image", "Production-style service bundle"]
    }
  ]
};
