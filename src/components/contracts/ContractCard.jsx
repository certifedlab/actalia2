import { Link } from "react-router-dom";
import { FileText, ArrowRight, Calendar, MapPin } from "lucide-react";
import StatusBadge from "./StatusBadge";
import moment from "moment";

const typeLabels = {
  lease: "Lease Agreement",
  sale: "Sale Agreement",
  service: "Service Contract",
  employment: "Employment Contract",
  other: "Other",
};

export default function ContractCard({ contract }) {
  return (
    <Link
      to={`/contract/${contract.id}`}
      className="group block bg-card border border-border rounded-lg p-5 hover:border-primary/20 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-primary/60" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {contract.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {typeLabels[contract.contract_type] || contract.contract_type}
            </p>
          </div>
        </div>
        <StatusBadge status={contract.status} />
      </div>

      <div className="space-y-1.5 mb-4">
        {contract.property_address && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{contract.property_address}</span>
          </div>
        )}
        {contract.registration_date && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3 flex-shrink-0" />
            <span>Registered {moment(contract.registration_date).format("MMM D, YYYY")}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-2">
          {contract.landlord_name && (
            <span className="text-xs text-muted-foreground">{contract.landlord_name}</span>
          )}
          {contract.landlord_name && contract.tenant_name && (
            <span className="text-xs text-muted-foreground">↔</span>
          )}
          {contract.tenant_name && (
            <span className="text-xs text-muted-foreground">{contract.tenant_name}</span>
          )}
        </div>
        <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
      </div>
    </Link>
  );
}