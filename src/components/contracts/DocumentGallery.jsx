import { FileText, Image, Eye } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

function DocThumbnail({ url, label, onClick }) {
  const isImage = /\.(jpg|jpeg|png|gif|webp)(\?|$)/i.test(url);

  return (
    <button
      onClick={onClick}
      className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 transition-all text-left"
    >
      <div className="aspect-[4/3] bg-muted/50 flex items-center justify-center relative overflow-hidden">
        {isImage ? (
          <img src={url} alt={label} className="w-full h-full object-cover" />
        ) : (
          <FileText className="w-8 h-8 text-muted-foreground/40" />
        )}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
          <Eye className="w-5 h-5 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
      <div className="px-3 py-2">
        <p className="text-xs font-medium text-foreground truncate">{label}</p>
      </div>
    </button>
  );
}

export default function DocumentGallery({ documents = [], labels = [] }) {
  const [viewDoc, setViewDoc] = useState(null);

  if (!documents || documents.length === 0) {
    return (
      <div>
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">Documents</h3>
        <div className="border border-dashed border-border rounded-lg p-8 text-center">
          <FileText className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No documents uploaded</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">
        Documents ({documents.length})
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {documents.map((url, i) => (
          <DocThumbnail
            key={i}
            url={url}
            label={labels[i] || `Document ${i + 1}`}
            onClick={() => setViewDoc({ url, label: labels[i] || `Document ${i + 1}` })}
          />
        ))}
      </div>

      <Dialog open={!!viewDoc} onOpenChange={() => setViewDoc(null)}>
        <DialogContent className="max-w-3xl">
          {viewDoc && (
            <div>
              <p className="text-sm font-medium mb-3">{viewDoc.label}</p>
              {/\.(jpg|jpeg|png|gif|webp)(\?|$)/i.test(viewDoc.url) ? (
                <img src={viewDoc.url} alt={viewDoc.label} className="w-full rounded-md" />
              ) : (
                <div className="bg-muted rounded-md p-12 text-center">
                  <FileText className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                  <a
                    href={viewDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent hover:underline font-medium"
                  >
                    Open document in new tab
                  </a>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}