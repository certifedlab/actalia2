import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ArrowLeft, ArrowRight, Check, Loader2, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import FieldGroup from "../components/contracts/FieldGroup";
import StepDetails from "../components/upload/StepDetails";
import StepParticipants from "../components/upload/StepParticipants";
import StepDocuments from "../components/upload/StepDocuments";
import StepReview from "../components/upload/StepReview";

const steps = [
  { id: 1, label: "Contract Details" },
  { id: 2, label: "Participants" },
  { id: 3, label: "Documents" },
  { id: 4, label: "Review & Submit" },
];

function generateToken() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const segments = [];
  for (let s = 0; s < 4; s++) {
    let seg = "";
    for (let i = 0; i < 4; i++) seg += chars[Math.floor(Math.random() * chars.length)];
    segments.push(seg);
  }
  return `ACT-${segments.join("-")}`;
}

export default function ContractUpload() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    contract_type: "lease",
    property_address: "",
    monthly_amount: "",
    currency: "USD",
    expiry_date: "",
    landlord_name: "",
    landlord_id: "",
    landlord_email: "",
    tenant_name: "",
    tenant_id: "",
    tenant_email: "",
    guarantor_name: "",
    guarantor_id: "",
    guarantor_email: "",
    notes: "",
  });
  const [docFiles, setDocFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const updateForm = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setUploading(true);
    for (const file of files) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setDocFiles((prev) => [...prev, { url: file_url, label: file.name }]);
    }
    setUploading(false);
  };

  const removeDoc = (idx) => {
    setDocFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const canNext = () => {
    if (step === 1) return form.title && form.contract_type;
    if (step === 2) return form.landlord_name || form.tenant_name;
    return true;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const token = generateToken();
    const now = new Date().toISOString();

    await base44.entities.Contract.create({
      ...form,
      monthly_amount: form.monthly_amount ? Number(form.monthly_amount) : undefined,
      token,
      status: "in_process",
      registration_date: now,
      documents: docFiles.map((d) => d.url),
      document_labels: docFiles.map((d) => d.label),
    });

    toast.success("Contract submitted for registration");
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Registry
      </button>

      <h1 className="text-2xl font-bold text-foreground font-serif tracking-tight mb-1">Register New Contract</h1>
      <p className="text-sm text-muted-foreground mb-8">Complete all steps to submit your contract for registration.</p>

      {/* Stepper */}
      <div className="flex items-center gap-1 mb-8">
        {steps.map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <div className="flex items-center gap-2 flex-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  step > s.id
                    ? "bg-accent text-accent-foreground"
                    : step === s.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s.id ? <Check className="w-3.5 h-3.5" /> : s.id}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-px flex-1 mx-2 ${step > s.id ? "bg-accent" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-card border border-border rounded-xl p-6">
        {step === 1 && <StepDetails form={form} updateForm={updateForm} />}
        {step === 2 && <StepParticipants form={form} updateForm={updateForm} />}
        {step === 3 && (
          <StepDocuments
            docFiles={docFiles}
            uploading={uploading}
            onUpload={handleFileUpload}
            onRemove={removeDoc}
            notes={form.notes}
            onNotesChange={(v) => updateForm("notes", v)}
          />
        )}
        {step === 4 && <StepReview form={form} docFiles={docFiles} />}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 1}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>

        {step < 4 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canNext()}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
            Submit for Registration
          </button>
        )}
      </div>
    </div>
  );
}