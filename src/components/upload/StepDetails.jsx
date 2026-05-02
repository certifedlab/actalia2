import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import FieldGroup from "../contracts/FieldGroup";

export default function StepDetails({ form, updateForm }) {
  return (
    <div className="space-y-5">
      <h2 className="text-base font-semibold text-foreground">Contract Details</h2>
      <FieldGroup label="Contract Title *">
        <Input value={form.title} onChange={(e) => updateForm("title", e.target.value)} placeholder="e.g., Residential Lease – Apt 302" />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Contract Type *">
          <Select value={form.contract_type} onValueChange={(v) => updateForm("contract_type", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="lease">Lease Agreement</SelectItem>
              <SelectItem value="sale">Sale Agreement</SelectItem>
              <SelectItem value="service">Service Contract</SelectItem>
              <SelectItem value="employment">Employment Contract</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
        <FieldGroup label="Currency">
          <Select value={form.currency} onValueChange={(v) => updateForm("currency", v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">USD</SelectItem>
              <SelectItem value="EUR">EUR</SelectItem>
              <SelectItem value="GBP">GBP</SelectItem>
              <SelectItem value="BRL">BRL</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
      </div>
      <FieldGroup label="Property / Subject Address">
        <Input value={form.property_address} onChange={(e) => updateForm("property_address", e.target.value)} placeholder="Full address" />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Monthly Amount">
          <Input type="number" value={form.monthly_amount} onChange={(e) => updateForm("monthly_amount", e.target.value)} placeholder="0.00" />
        </FieldGroup>
        <FieldGroup label="Expiry Date">
          <Input type="date" value={form.expiry_date} onChange={(e) => updateForm("expiry_date", e.target.value)} />
        </FieldGroup>
      </div>
    </div>
  );
}