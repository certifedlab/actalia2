export default function StepReview({ form, docFiles }) {
  const fields = [
    { label: "Title", value: form.title },
    { label: "Type", value: form.contract_type },
    { label: "Address", value: form.property_address },
    { label: "Monthly", value: form.monthly_amount ? `${form.currency} ${form.monthly_amount}` : null },
    { label: "Expiry", value: form.expiry_date },
    { label: "Landlord", value: form.landlord_name },
    { label: "Tenant", value: form.tenant_name },
    { label: "Guarantor", value: form.guarantor_name },
    { label: "Documents", value: docFiles.length > 0 ? `${docFiles.length} file(s)` : null },
  ].filter((f) => f.value);

  return (
    <div className="space-y-5">
      <h2 className="text-base font-semibold text-foreground">Review {"&"} Submit</h2>
      <p className="text-sm text-muted-foreground">Please review all information before submitting.</p>
      <div className="space-y-3">
        {fields.map((f) => (
          <div key={f.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">{f.label}</span>
            <span className="text-sm font-medium text-foreground">{f.value}</span>
          </div>
        ))}
      </div>
      {form.notes && (
        <div className="bg-muted/30 rounded-lg p-4 border border-border">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-1">Notes</p>
          <p className="text-sm text-foreground">{form.notes}</p>
        </div>
      )}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <p className="text-sm text-accent font-medium">Ready to submit</p>
        <p className="text-xs text-muted-foreground mt-1">
          Your contract will be assigned a unique registration token and marked as &quot;In Process&quot; upon submission.
        </p>
      </div>
    </div>
  );
}