import { User, Building2, ShieldCheck } from "lucide-react";

function ParticipantCard({ icon: Icon, role, name, idNumber, email, accentColor }) {
  if (!name) return null;
  
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${accentColor}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">{role}</p>
          <p className="text-sm font-semibold text-foreground mt-0.5 truncate">{name}</p>
          {idNumber && (
            <p className="text-xs text-muted-foreground mt-1 font-mono">{idNumber}</p>
          )}
          {email && (
            <p className="text-xs text-muted-foreground mt-0.5 truncate">{email}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ParticipantsSection({ contract }) {
  const participants = [
    {
      icon: Building2,
      role: "Landlord / Party A",
      name: contract.landlord_name,
      idNumber: contract.landlord_id,
      email: contract.landlord_email,
      accentColor: "bg-primary/10 text-primary",
    },
    {
      icon: User,
      role: "Tenant / Party B",
      name: contract.tenant_name,
      idNumber: contract.tenant_id,
      email: contract.tenant_email,
      accentColor: "bg-accent/10 text-accent",
    },
    {
      icon: ShieldCheck,
      role: "Guarantor",
      name: contract.guarantor_name,
      idNumber: contract.guarantor_id,
      email: contract.guarantor_email,
      accentColor: "bg-amber-100 text-amber-700",
    },
  ].filter((p) => p.name);

  if (participants.length === 0) return null;

  return (
    <div>
      <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">Participants</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {participants.map((p, i) => (
          <ParticipantCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
}