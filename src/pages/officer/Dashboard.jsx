import { TrendingUp, Users, CheckCircle, Briefcase, AlertTriangle } from "lucide-react";
import { placementStats, officers } from "../../mockData";
import { StatCard } from "../../components/StatCard";
import { BadgePill } from "../../components/BadgePill";

export function OfficerDashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-text-primary mb-1">Placement Overview</h2>
        <p className="text-text-secondary">High-level analytics for the current academic year.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard title="Total Students" value="1,245" trend="up" trendValue="12 this week" className="lg:col-span-1" />
        <StatCard title="Placement Ready" value="847" trend="up" trendValue="68% of total" className="lg:col-span-1" />
        <StatCard title="Placed Students" value="312" trend="up" trendValue="25.1%" className="lg:col-span-1" />
        <StatCard title="Active Mentors" value="18" className="lg:col-span-1" />
        <StatCard title="Upcoming Drives" value="4" className="lg:col-span-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department-wise Readiness */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm lg:col-span-2">
          <h3 className="font-semibold text-text-primary mb-6">Department-wise Readiness</h3>
          <div className="space-y-5">
            {Object.entries(placementStats.readiness).map(([dept, score]) => (
              <div key={dept}>
                <div className="flex justify-between items-end mb-1">
                  <span className="font-medium text-text-primary">{dept}</span>
                  <span className="text-sm font-bold text-primary">{score}%</span>
                </div>
                <div className="w-full h-3 bg-surface-alt rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary" 
                    style={{ width: `${score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Alerts */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold text-text-primary flex items-center gap-2 mb-6">
            <AlertTriangle size={18} className="text-danger" /> Risk Alerts
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-danger/5 border border-danger/20 rounded-lg flex items-start gap-3">
               <div className="mt-0.5 text-danger">🔴</div>
               <div>
                 <div className="font-medium text-text-primary">42 students below 60% readiness</div>
                 <div className="text-xs text-text-secondary mt-1">Primarily from MECH department</div>
               </div>
            </div>
            <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg flex items-start gap-3">
               <div className="mt-0.5 text-warning">🟡</div>
               <div>
                 <div className="font-medium text-text-primary">78 students below 75% attendance</div>
                 <div className="text-xs text-text-secondary mt-1">Action required by mentors</div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Drives Table */}
      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-text-primary">Recent Placement Drives</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-sm text-text-secondary">
                <th className="py-3 font-medium">Company</th>
                <th className="py-3 font-medium">Date</th>
                <th className="py-3 font-medium text-right">Applied</th>
                <th className="py-3 font-medium text-right">Shortlisted</th>
                <th className="py-3 font-medium text-right">Selected</th>
              </tr>
            </thead>
            <tbody>
              {placementStats.drives.map((drive, idx) => (
                <tr key={idx} className="border-b border-border/50 hover:bg-surface-alt transition-colors">
                  <td className="py-4 font-medium text-text-primary">{drive.company}</td>
                  <td className="py-4 text-text-secondary text-sm">{drive.date}</td>
                  <td className="py-4 text-right">{drive.applied}</td>
                  <td className="py-4 text-right text-primary font-medium">{drive.shortlisted}</td>
                  <td className="py-4 text-right text-success font-bold">{drive.selected}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
