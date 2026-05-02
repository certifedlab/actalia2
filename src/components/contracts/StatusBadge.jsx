import { CheckCircle, Clock, XCircle, AlertCircle, FileText } from "lucide-react";

const statusConfig = {
  draft: {
    label: "Draft",
    icon: FileText,
    className: "bg-muted text-muted-foreground",
  },
  in_process: {
    label: "In Process",
    icon: Clock,
    className: "bg-amber-50 text-amber-700 border border-amber-200",
  },
  registered: {
    label: "Registered",
    icon: CheckCircle,
    className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  },
  expired: {
    label: "Expired",
    icon: AlertCircle,
    className: "bg-red-50 text-red-600 border border-red-200",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    className: "bg-gray-100 text-gray-500 border border-gray-200",
  },
};

export default function StatusBadge({ status, size = "sm" }) {
  const config = statusConfig[status] || statusConfig.draft;
  const Icon = config.icon;

  const sizeClasses = size === "lg"
    ? "px-3 py-1.5 text-sm gap-2"
    : "px-2 py-1 text-xs gap-1.5";

  return (
    <span className={`inline-flex items-center rounded-md font-medium ${config.className} ${sizeClasses}`}>
      <Icon className={size === "lg" ? "w-4 h-4" : "w-3 h-3"} />
      {config.label}
    </span>
  );
}