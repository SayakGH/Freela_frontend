import { useParams } from "react-router-dom";
import { useState } from "react";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";

interface Project {
  id: string;
  name: string;
  client: string;
  budget: string;
  status: "pending" | "in-progress" | "completed";
  description: string;
  deadline: string;
  team: number;
  progress: number;
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "E-commerce Website",
    client: "TechStart Inc",
    budget: "$5,000",
    status: "in-progress",
    description:
      "Full-stack ecommerce platform with product catalog, payments, and admin dashboard.",
    deadline: "Mar 20, 2026",
    team: 3,
    progress: 65,
  },
  {
    id: "2",
    name: "Mobile App Design",
    client: "Creative Labs",
    budget: "$3,200",
    status: "completed",
    description: "UI/UX design for a fintech mobile application.",
    deadline: "Completed",
    team: 2,
    progress: 100,
  },
];

const ProjectDetailsPage = () => {
  const { id } = useParams<{ id: string }>();

  const project = mockProjects.find((p) => p.id === id);

  const [form, setForm] = useState<Project | undefined>(project);

  const handleChange = <K extends keyof Project>(
    field: K,
    value: Project[K],
  ) => {
    if (!form) return;

    setForm({
      ...form,
      [field]: value,
    });
  };

  const handleSave = () => {
    console.log("Saving project:", form);
    alert("Project updated successfully");
  };

  if (!form) {
    return (
      <div className="text-center text-slate-400 py-20">Project not found</div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">{form.name}</h1>
          <p className="text-slate-500 mt-1">Project Details</p>
        </div>

        <Badge
          variant={
            form.status === "completed"
              ? "success"
              : form.status === "pending"
                ? "warning"
                : "info"
          }
        >
          {form.status}
        </Badge>
      </div>

      {/* Project Info */}

      <Card>
        <h3 className="text-lg font-semibold text-white mb-6">
          Project Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Project Name */}

          <div>
            <label className="text-sm text-slate-400">Project Name</label>

            <input
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>

          {/* Client */}

          <div>
            <label className="text-sm text-slate-400">Client</label>

            <input
              value={form.client}
              onChange={(e) => handleChange("client", e.target.value)}
              className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>

          {/* Budget */}

          <div>
            <label className="text-sm text-slate-400">Budget</label>

            <input
              value={form.budget}
              onChange={(e) => handleChange("budget", e.target.value)}
              className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>

          {/* Deadline */}

          <div>
            <label className="text-sm text-slate-400">Deadline</label>

            <input
              value={form.deadline}
              onChange={(e) => handleChange("deadline", e.target.value)}
              className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>

          {/* Team */}

          <div>
            <label className="text-sm text-slate-400">Team Members</label>

            <input
              type="number"
              value={form.team}
              onChange={(e) => handleChange("team", Number(e.target.value))}
              className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>

          {/* Progress */}

          <div>
            <label className="text-sm text-slate-400">Progress %</label>

            <input
              type="number"
              value={form.progress}
              onChange={(e) => handleChange("progress", Number(e.target.value))}
              className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
            />
          </div>
        </div>

        {/* Description */}

        <div className="mt-6">
          <label className="text-sm text-slate-400">Description</label>

          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full mt-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
          />
        </div>

        {/* Save Button */}

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-500 transition"
          >
            Save Changes
          </button>
        </div>
      </Card>

      {/* Progress Section */}

      <Card>
        <h3 className="text-lg font-semibold text-white mb-4">Progress</h3>

        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 transition-all"
            style={{ width: `${form.progress}%` }}
          />
        </div>

        <p className="text-sm text-slate-500 mt-2">
          {form.progress}% completed
        </p>
      </Card>
    </div>
  );
};

export default ProjectDetailsPage;
