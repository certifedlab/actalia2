import { Upload, X, Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import FieldGroup from "../contracts/FieldGroup";

export default function StepDocuments({ docFiles, uploading, onUpload, onRemove, notes, onNotesChange }) {
  return (
    <div className="space-y-5">
      <h2 className="text-base font-semibold text-foreground">Documents {"&"} Notes</h2>
      <p className="text-sm text-muted-foreground">Upload contract pages, IDs, photos, or supporting documents.</p>

      <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-8 cursor-pointer hover:border-primary/30 transition-colors">
        {uploading ? (
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground mb-2" />
        ) : (
          <Upload className="w-6 h-6 text-muted-foreground mb-2" />
        )}
        <p className="text-sm font-medium text-foreground">{uploading ? "Uploading..." : "Click to upload files"}</p>
        <p className="text-xs text-muted-foreground mt-1">PDF, images, or documents</p>
        <input type="file" multiple onChange={onUpload} className="hidden" accept="image/*,.pdf,.doc,.docx" />
      </label>

      {docFiles.length > 0 && (
        <div className="space-y-2">
          {docFiles.map((doc, i) => (
            <div key={i} className="flex items-center gap-3 bg-muted/30 border border-border rounded-lg px-4 py-3">
              <div className="w-8 h-8 rounded bg-primary/5 flex items-center justify-center flex-shrink-0">
                <Upload className="w-4 h-4 text-primary/60" />
              </div>
              <span className="text-sm text-foreground flex-1 truncate">{doc.label}</span>
              <button onClick={() => onRemove(i)} className="p-1 hover:bg-secondary rounded transition-colors">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ))}
        </div>
      )}

      <FieldGroup label="Additional Notes">
        <Textarea
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Any additional information about this contract..."
          rows={3}
        />
      </FieldGroup>
    </div>
  );
}