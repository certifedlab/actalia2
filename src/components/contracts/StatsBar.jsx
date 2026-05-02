import { FileText, CheckCircle, Clock, AlertCircle } from "lucide-react";

export default function StatsBar({ contracts }) {
  const total = contracts.length;
  const registered = contracts.filter((c) => c.status === "registered").length;
  const inProcess = contracts.filter((c) => c.status === "in_process").length;
  const drafts = contracts.filter((c) => c.status === "draft").length;

  const stats = [
    { label: "Total Contracts", value: total, icon: FileText, color: "text-primary" },
    { label: "Registered", value: registered, icon: CheckCircle, color: "text-emerald-600" },
    { label: "In Process", value: inProcess, icon: Clock, color: "text-amber-600" },
    { label: "Drafts", value: drafts, icon: AlertCircle, color: "text-muted-foreground" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <Icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5 font-medium">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}