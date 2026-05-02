import { Input } from "@/components/ui/input";
import FieldGroup from "../contracts/FieldGroup";

function ParticipantFields({ title, prefix, form, updateForm }) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Full Name">
          <Input
            value={form[`${prefix}_name`]}
            onChange={(e) => updateForm(`${prefix}_name`, e.target.value)}
            placeholder="Full legal name"
          />
        </FieldGroup>
        <FieldGroup label="ID / Document Number">
          <Input
            value={form[`${prefix}_id`]}
            onChange={(e) => updateForm(`${prefix}_id`, e.target.value)}
            placeholder="Identification number"
          />
        </FieldGroup>
      </div>
      <FieldGroup label="Email">
        <Input
          type="email"
          value={form[`${prefix}_email`]}
          onChange={(e) => updateForm(`${prefix}_email`, e.target.value)}
          placeholder="email@example.com"
        />
      </FieldGroup>
    </div>
  );
}

export default function StepParticipants({ form, updateForm }) {
  return (
    <div className="space-y-6">
      <h2 className="text-base font-semibold text-foreground">Participants</h2>
      <ParticipantFields title="Landlord / Party A" prefix="landlord" form={form} updateForm={updateForm} />
      <div className="border-t border-border" />
      <ParticipantFields title="Tenant / Party B" prefix="tenant" form={form} updateForm={updateForm} />
      <div className="border-t border-border" />
      <ParticipantFields title="Guarantor (optional)" prefix="guarantor" form={form} updateForm={updateForm} />
    </div>
  );
}