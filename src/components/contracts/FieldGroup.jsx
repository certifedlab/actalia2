import { Label } from "@/components/ui/label";

export default function FieldGroup({ label, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-foreground">{label}</Label>
      {children}
    </div>
  );
}