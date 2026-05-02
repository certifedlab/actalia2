import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { Plus, Search, Filter, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ContractCard from "../components/contracts/ContractCard";
import StatsBar from "../components/contracts/StatsBar";

export default function Dashboard() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const load = async () => {
      const data = await base44.entities.Contract.list("-created_date", 100);
      setContracts(data);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = contracts.filter((c) => {
    const matchSearch = !search || 
      c.title?.toLowerCase().includes(search.toLowerCase()) ||
      c.landlord_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.tenant_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.token?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight font-serif">Contract Registry</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage and track your registered contracts</p>
        </div>
        <Link
          to="/upload"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Register Contract
        </Link>
      </div>

      {/* Stats */}
      <StatsBar contracts={contracts} />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by title, participant, or token..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="in_process">In Process</SelectItem>
            <SelectItem value="registered">Registered</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Contract List */}
      {filtered.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
            <Search className="w-5 h-5 text-muted-foreground" />
          </div>
          <h3 className="text-sm font-medium text-foreground mb-1">No contracts found</h3>
          <p className="text-xs text-muted-foreground mb-4">
            {contracts.length === 0 
              ? "Start by registering your first contract" 
              : "Try adjusting your search or filter"}
          </p>
          {contracts.length === 0 && (
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <Plus className="w-4 h-4" />
              Register your first contract
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((contract) => (
            <ContractCard key={contract.id} contract={contract} />
          ))}
        </div>
      )}
    </div>
  );
}