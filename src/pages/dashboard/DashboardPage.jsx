import { useState, useEffect } from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const statsData = [
  { label: 'Total Projects', value: '12', change: '+2 this month', color: 'bg-indigo-500' },
  { label: 'Pending Invoices', value: '$3,450', change: '3 invoices pending', color: 'bg-amber-500' },
  { label: 'Completed', value: '8', change: '+1 this week', color: 'bg-emerald-500' },
  { label: 'Hourly Rate', value: '$75/hr', change: 'Active now', color: 'bg-blue-500' },
];

const recentProjects = [
  { id: 1, name: 'E-commerce Website', client: 'TechStart Inc', amount: '$5,000', status: 'in-progress', due: '2 days' },
  { id: 2, name: 'Mobile App Design', client: 'Creative Labs', amount: '$3,200', status: 'completed', due: 'Done' },
  { id: 3, name: 'API Development', client: 'DataSystems', amount: '$4,500', status: 'pending', due: '5 days' },
  { id: 4, name: 'Dashboard Analytics', client: 'FinTrack', amount: '$2,800', status: 'in-progress', due: '1 week' },
];

const recentActivity = [
  { id: 1, action: 'Invoice #1234 paid', time: '2 hours ago', type: 'success' },
  { id: 2, action: 'New project request from TechStart', time: '4 hours ago', type: 'info' },
  { id: 3, action: 'Profile updated', time: 'Yesterday', type: 'neutral' },
  { id: 4, action: 'Invoice #1233 sent', time: '2 days ago', type: 'warning' },
];

// ─── Component ─────────────────────────────────────────────────────────────────
function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
          <p className="text-slate-500 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, Freelancer!</h1>
          <p className="text-slate-500 mt-1">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
            Export Report
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-medium bg-brand-600 text-white hover:bg-brand-500 hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
            + New Project
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, idx) => (
          <Card key={idx} hover className="relative overflow-hidden group">
            <div className={`absolute right-0 top-0 w-24 h-24 ${stat.color} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`} />
            <div className="relative z-10">
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">{stat.value}</span>
              </div>
              <p className={`text-xs mt-2 ${stat.color.replace('bg-', 'text-')}`}>
                {stat.change}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Projects */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Projects</h3>
              <button className="text-sm text-brand-400 hover:text-brand-300 transition-colors">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 hover:border-brand-500/20 cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' }}>
                      <span className="text-white font-bold text-lg">{project.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-medium group-hover:text-brand-300 transition-colors">
                        {project.name}
                      </h4>
                      <p className="text-sm text-slate-500">{project.client}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden md:block">
                      <p className="text-white font-medium">{project.amount}</p>
                      <p className="text-xs text-slate-500">Due: {project.due}</p>
                    </div>
                    <Badge variant={project.status === 'completed' ? 'success' : project.status === 'pending' ? 'warning' : 'info'}>
                      {project.status === 'completed' ? 'Done' : project.status === 'pending' ? 'Pending' : 'In Progress'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Activity</h3>
              <button className="text-sm text-brand-400 hover:text-brand-300 transition-colors">
                See all
              </button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                    activity.type === 'success' ? 'bg-emerald-400' :
                    activity.type === 'warning' ? 'bg-amber-400' :
                    activity.type === 'info' ? 'bg-indigo-400' : 'bg-slate-500'
                  }`} />
                  <div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activity.action}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <h4 className="text-sm font-semibold text-slate-300 mb-4">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-xs text-slate-400">Create Invoice</span>
                </button>
                <button className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg hover:bg-white/5 transition-colors">
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span className="text-xs text-slate-400">Find Clients</span>
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
