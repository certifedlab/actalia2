import { Copy, Fingerprint } from "lucide-react";
import { toast } from "sonner";

export default function ContractToken({ token }) {
  if (!token) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(token);
    toast.success("Token copied to clipboard");
  };

  return (
    <div className="flex items-center gap-3 bg-muted/50 border border-border rounded-lg px-4 py-3">
      <Fingerprint className="w-5 h-5 text-accent flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-0.5">Registration Token</p>
        <p className="text-sm font-mono font-medium text-foreground truncate">{token}</p>
      </div>
      <button
        onClick={handleCopy}
        className="p-2 rounded-md hover:bg-secondary transition-colors flex-shrink-0"
        title="Copy token"
      >
        <Copy className="w-4 h-4 text-muted-foreground" />
      </button>
    </div>
  );
}