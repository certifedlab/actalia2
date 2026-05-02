import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ArrowLeft, Download, Calendar, MapPin, DollarSign, Loader2, Shield } from "lucide-react";
import moment from "moment";
import StatusBadge from "../components/contracts/StatusBadge";
import ContractToken from "../components/contracts/ContractToken";
import ParticipantsSection from "../components/contracts/ParticipantsSection";
import DocumentGallery from "../components/contracts/DocumentGallery";

const typeLabels = {
  lease: "Lease Agreement",
  sale: "Sale Agreement",
  service: "Service Contract",
  employment: "Employment Contract",
  other: "Other",
};

export default function ContractSummary() {
  const { contractId } = useParams();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await base44.entities.Contract.get(contractId);
      setContract(data);
      setLoading(false);
    };
    load();
  }, [contractId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!contract) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-sm text-muted-foreground">Contract not found</p>
        <Link to="/" className="text-sm text-accent hover:underline mt-2 inline-block">Return to dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Back link */}
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Registry
      </Link>

      {/* Certificate Header */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {/* Top bar */}
        <div className="bg-primary px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary-foreground/70" />
            <div>
              <p className="text-xs text-primary-foreground/60 uppercase tracking-widest font-medium">Actaria Digital Registry</p>
              <p className="text-[10px] text-primary-foreground/40 mt-0.5">Certificate of Registration</p>
            </div>
          </div>
          <StatusBadge status={contract.status} size="lg" />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Title & Type */}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground font-serif tracking-tight">{contract.title}</h1>
            <p className="text-sm text-muted-foreground mt-1">{typeLabels[contract.contract_type] || contract.contract_type}</p>
          </div>

          {/* Token */}
          <ContractToken token={contract.token} />

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contract.registration_date && (
              <DetailItem
                icon={Calendar}
                label="Registration Date"
                value={moment(contract.registration_date).format("MMMM D, YYYY")}
              />
            )}
            {contract.expiry_date && (
              <DetailItem
                icon={Calendar}
                label="Expiry Date"
                value={moment(contract.expiry_date).format("MMMM D, YYYY")}
              />
            )}
            {contract.property_address && (
              <DetailItem
                icon={MapPin}
                label="Property Address"
                value={contract.property_address}
              />
            )}
            {contract.monthly_amount && (
              <DetailItem
                icon={DollarSign}
                label="Monthly Amount"
                value={`${contract.currency || "USD"} ${contract.monthly_amount.toLocaleString()}`}
              />
            )}
          </div>

          {/* Participants */}
          <ParticipantsSection contract={contract} />

          {/* Documents */}
          <DocumentGallery documents={contract.documents} labels={contract.document_labels} />

          {/* Notes */}
          {contract.notes && (
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2">Notes</h3>
              <p className="text-sm text-foreground leading-relaxed bg-muted/30 rounded-lg p-4 border border-border">
                {contract.notes}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Certificate
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border px-6 py-3 bg-muted/30 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Contract ID: {contract.id}</span>
          <span>Created {moment(contract.created_date).format("MMM D, YYYY")}</span>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">{label}</p>
        <p className="text-sm font-medium text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}