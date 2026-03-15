import { useState } from "react";
import Card from "../../components/common/Card";

interface Client {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  projects: number;
}

const initialClients: Client[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@techstart.com",
    company: "TechStart Inc",
    phone: "+1 555 1234",
    projects: 3,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@creativelabs.com",
    company: "Creative Labs",
    phone: "+1 555 5678",
    projects: 2,
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@datasystems.com",
    company: "DataSystems",
    phone: "+1 555 9012",
    projects: 5,
  },
];

const ClientsPage = () => {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newClient, setNewClient] = useState<Client>({
    id: 0,
    name: "",
    email: "",
    company: "",
    phone: "",
    projects: 0,
  });

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(search.toLowerCase()) ||
      client.company.toLowerCase().includes(search.toLowerCase()),
  );

  const handleEdit = (id: number) => {
    setEditingId(id);
  };

  const handleChange = (
    id: number,
    field: keyof Client,
    value: string | number,
  ) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === id ? { ...client, [field]: value } : client,
      ),
    );
  };

  const handleSave = () => {
    setEditingId(null);
  };

  const addClient = () => {
    if (!newClient.name || !newClient.email) return;

    setClients([
      ...clients,
      {
        ...newClient,
        id: Date.now(),
      },
    ]);

    setNewClient({
      id: 0,
      name: "",
      email: "",
      company: "",
      phone: "",
      projects: 0,
    });

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Clients</h1>
          <p className="text-slate-500 mt-1">Manage your freelance clients</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-500 transition"
        >
          + Add Client
        </button>
      </div>

      {/* Search */}

      <Card>
        <input
          type="text"
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-72 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
        />
      </Card>

      {/* Clients Table */}

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-white/10">
                <th className="py-3">Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Phone</th>
                <th>Projects</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredClients.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="py-3">
                    {editingId === client.id ? (
                      <input
                        value={client.name}
                        onChange={(e) =>
                          handleChange(client.id, "name", e.target.value)
                        }
                        className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white"
                      />
                    ) : (
                      <span className="text-white">{client.name}</span>
                    )}
                  </td>

                  <td>
                    {editingId === client.id ? (
                      <input
                        value={client.email}
                        onChange={(e) =>
                          handleChange(client.id, "email", e.target.value)
                        }
                        className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white"
                      />
                    ) : (
                      <span className="text-slate-300">{client.email}</span>
                    )}
                  </td>

                  <td>
                    {editingId === client.id ? (
                      <input
                        value={client.company}
                        onChange={(e) =>
                          handleChange(client.id, "company", e.target.value)
                        }
                        className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white"
                      />
                    ) : (
                      <span className="text-slate-300">{client.company}</span>
                    )}
                  </td>

                  <td>
                    {editingId === client.id ? (
                      <input
                        value={client.phone}
                        onChange={(e) =>
                          handleChange(client.id, "phone", e.target.value)
                        }
                        className="bg-white/5 border border-white/10 px-2 py-1 rounded text-white"
                      />
                    ) : (
                      <span className="text-slate-300">{client.phone}</span>
                    )}
                  </td>

                  <td className="text-slate-300">{client.projects}</td>

                  <td>
                    {editingId === client.id ? (
                      <button
                        onClick={handleSave}
                        className="text-green-400 hover:text-green-300"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(client.id)}
                        className="text-brand-400 hover:text-brand-300"
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Client Modal */}

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-[#0f0f1a] border border-white/10 rounded-xl p-6 w-full max-w-lg">
            <h3 className="text-lg font-semibold text-white mb-4">
              Add New Client
            </h3>

            <div className="space-y-4">
              <input
                placeholder="Name"
                value={newClient.name}
                onChange={(e) =>
                  setNewClient({ ...newClient, name: e.target.value })
                }
                className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded text-white"
              />

              <input
                placeholder="Email"
                value={newClient.email}
                onChange={(e) =>
                  setNewClient({ ...newClient, email: e.target.value })
                }
                className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded text-white"
              />

              <input
                placeholder="Company"
                value={newClient.company}
                onChange={(e) =>
                  setNewClient({ ...newClient, company: e.target.value })
                }
                className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded text-white"
              />

              <input
                placeholder="Phone"
                value={newClient.phone}
                onChange={(e) =>
                  setNewClient({ ...newClient, phone: e.target.value })
                }
                className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded text-white"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-slate-400 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={addClient}
                className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-500"
              >
                Create Client
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientsPage;
