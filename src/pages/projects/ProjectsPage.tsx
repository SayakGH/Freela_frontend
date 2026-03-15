import { useState } from "react";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import { useNavigate } from "react-router-dom";

const projectsData = [
  {
    id: 1,
    name: "E-commerce Website",
    client: "TechStart Inc",
    budget: "$5,000",
    progress: 65,
    status: "in-progress",
    deadline: "Mar 20, 2026",
    team: 3,
  },
  {
    id: 2,
    name: "Mobile App Design",
    client: "Creative Labs",
    budget: "$3,200",
    progress: 100,
    status: "completed",
    deadline: "Completed",
    team: 2,
  },
  {
    id: 3,
    name: "API Development",
    client: "DataSystems",
    budget: "$4,500",
    progress: 30,
    status: "pending",
    deadline: "Mar 28, 2026",
    team: 4,
  },
  {
    id: 4,
    name: "Analytics Dashboard",
    client: "FinTrack",
    budget: "$2,800",
    progress: 50,
    status: "in-progress",
    deadline: "Apr 02, 2026",
    team: 2,
  },
  {
    id: 5,
    name: "AI Chatbot Integration",
    client: "FutureAI",
    budget: "$6,500",
    progress: 15,
    status: "pending",
    deadline: "Apr 10, 2026",
    team: 5,
  },
  {
    id: 6,
    name: "Marketing Landing Page",
    client: "Growthify",
    budget: "$1,500",
    progress: 90,
    status: "in-progress",
    deadline: "Mar 15, 2026",
    team: 1,
  },
];

function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();

  const filteredProjects = projectsData.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.client.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "all" ? true : project.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Projects</h1>
          <p className="text-slate-500 mt-1">
            Manage and track all your freelance projects
          </p>
        </div>

        <button className="px-4 py-2 rounded-lg text-sm font-medium bg-brand-600 text-white hover:bg-brand-500 hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
          + Create Project
        </button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <input
            type="text"
            placeholder="Search projects..."
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-brand-500 w-full md:w-72"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex gap-2">
            {["all", "in-progress", "pending", "completed"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                  filter === status
                    ? "bg-brand-600 text-white"
                    : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}
              >
                {status === "all"
                  ? "All"
                  : status === "in-progress"
                    ? "In Progress"
                    : status === "pending"
                      ? "Pending"
                      : "Completed"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Projects Grid */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            hover
            onClick={() => navigate(`/projects/${project.id}`)}
            className="cursor-pointer group relative overflow-hidden"
          >
            {/* Gradient decoration */}
            <div className="absolute right-0 top-0 w-28 h-28 bg-indigo-500 opacity-10 rounded-bl-full -mr-4 -mt-4 group-hover:scale-110 transition-transform" />

            <div className="relative z-10 space-y-4">
              {/* Title */}

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-brand-300 transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    Client: {project.client}
                  </p>
                </div>

                <Badge
                  variant={
                    project.status === "completed"
                      ? "success"
                      : project.status === "pending"
                        ? "warning"
                        : "info"
                  }
                >
                  {project.status === "completed"
                    ? "Completed"
                    : project.status === "pending"
                      ? "Pending"
                      : "In Progress"}
                </Badge>
              </div>

              {/* Budget */}

              <div className="flex justify-between text-sm text-slate-400">
                <span>Budget</span>
                <span className="text-white font-medium">{project.budget}</span>
              </div>

              {/* Deadline */}

              <div className="flex justify-between text-sm text-slate-400">
                <span>Deadline</span>
                <span>{project.deadline}</span>
              </div>

              {/* Team */}

              <div className="flex justify-between text-sm text-slate-400">
                <span>Team</span>
                <span>{project.team} members</span>
              </div>

              {/* Progress */}

              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>

                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {/* Footer */}

              <div className="flex justify-between pt-3 border-t border-white/5">
                <button className="text-xs text-slate-400 hover:text-white transition-colors">
                  View Details
                </button>

                <button className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                  Manage
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}

      {filteredProjects.length === 0 && (
        <Card className="text-center py-16">
          <h3 className="text-white text-lg font-semibold">
            No projects found
          </h3>

          <p className="text-slate-500 mt-2">
            Try adjusting your search or filters
          </p>
        </Card>
      )}
    </div>
  );
}

export default ProjectsPage;
