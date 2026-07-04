import React, { useState, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  User,
  CheckCircle2,
  Users,
} from "lucide-react";

// Static asset data pulled out of the render loop to ensure reference stability
const CANDIDATES_DATA = [
  { id: "CAN-001", name: "Priya Sharma", role: "Frontend Developer", email: "priya@gmail.com", status: "Active" },
  { id: "CAN-002", name: "Rahul Verma", role: "Frontend Developer", email: "rahul@gmail.com", status: "Active" },
  { id: "CAN-003", name: "Aman Singh", role: "React Developer", email: "aman@gmail.com", status: "Pending" },
  { id: "CAN-004", name: "Neha Kapoor", role: "UI/UX Designer", email: "neha@gmail.com", status: "Active" },
  { id: "CAN-005", name: "Rohan Gupta", role: "Frontend Developer", email: "rohan@gmail.com", status: "Active" },
];

const AssignCandidates = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [search, setSearch] = useState("");
  const [selectedCandidates, setSelectedCandidates] = useState([]);

  // Performance Optimization: Memoized filter logic prevents recalculation on candidate selection toggles
  const filteredCandidates = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return CANDIDATES_DATA;
    return CANDIDATES_DATA.filter(
      (candidate) =>
        candidate.name.toLowerCase().includes(query) ||
        candidate.role.toLowerCase().includes(query)
    );
  }, [search]);

  // Performance Optimization: Stable reference across state updates
  const toggleCandidate = useCallback((candidate) => {
    setSelectedCandidates((prevSelected) => {
      const exists = prevSelected.some((item) => item.id === candidate.id);
      if (exists) {
        return prevSelected.filter((item) => item.id !== candidate.id);
      }
      return [...prevSelected, candidate];
    });
  }, []);

  const handleAssign = useCallback(() => {
    if (selectedCandidates.length === 0) return;
    
    console.log("Assessment:", id, "Assigned To:", selectedCandidates);
    alert(`${selectedCandidates.length} candidate(s) assigned successfully`);

    navigate(`/admin/assessments/${id}`, {
      state: { assignedCandidates: selectedCandidates },
    });
  }, [id, selectedCandidates, navigate]);

  const handleBack = useCallback(() => navigate(-1), [navigate]);
  const handleSearchChange = useCallback((e) => setSearch(e.target.value), []);

  const hasSelection = selectedCandidates.length > 0;

  return (
    <main className="px-4 sm:px-6 pb-6 pt-2 bg-[#F8FAFC] min-h-screen space-y-5 antialiased text-slate-900">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-2">
        <div className="flex items-start sm:items-center gap-3">
          <button
            onClick={handleBack}
            aria-label="Go back to previous page"
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Assign Candidates
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Select candidates for this assessment
            </p>
          </div>
        </div>

        <button
          disabled={!hasSelection}
          onClick={handleAssign}
          aria-label={`Assign assessment to ${selectedCandidates.length} selected candidates`}
          className="w-full sm:w-auto text-center justify-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Assign Assessment
        </button>
      </header>

      {/* Stats Dashboard Layout */}
      <section aria-label="Assessment Statistics" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">
            Assessment ID
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 break-all">
            {id}
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">
            Total Candidates
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-blue-600">
            {CANDIDATES_DATA.length}
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm transition-all">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1">
            Selected
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-emerald-600">
            {selectedCandidates.length}
          </h2>
        </div>
      </section>

      {/* Search Input Controls */}
      <section aria-label="Candidate Query Filters" className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="relative max-w-md">
          <label htmlFor="candidate-search" className="sr-only">
            Search candidates by name or role
          </label>
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="candidate-search"
            type="search"
            placeholder="Search candidates by name or role..."
            value={search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all placeholder-slate-400"
          />
        </div>
      </section>

      {/* Candidate Dynamic Cards Section */}
      <section aria-label="Available Candidates Inventory" className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-blue-600" aria-hidden="true" />
            <h2 className="font-bold text-slate-900 text-sm sm:text-base">
              Candidates List
            </h2>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-3.5">
          {filteredCandidates.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              No matching candidates discovered.
            </div>
          ) : (
            filteredCandidates.map((candidate) => {
              const isSelected = selectedCandidates.some((item) => item.id === candidate.id);

              return (
                <div
                  key={candidate.id}
                  onClick={() => toggleCandidate(candidate)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleCandidate(candidate);
                    }
                  }}
                  role="checkbox"
                  aria-checked={isSelected}
                  tabIndex={0}
                  className={`group border rounded-xl p-4 cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 outline-none select-none ${
                    isSelected
                      ? "border-blue-500 bg-blue-50/60 shadow-sm"
                      : "border-slate-200 hover:bg-slate-50/80 hover:border-slate-300"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-blue-100 text-blue-600"
                            : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                        }`}
                      >
                        <User size={18} aria-hidden="true" />
                      </div>

                      <div className="space-y-0.5">
                        <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                          {candidate.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium">
                          {candidate.role}
                        </p>
                        <p className="text-xs text-slate-400 break-all">
                          {candidate.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
                          candidate.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {candidate.status}
                      </span>

                      <div className="w-6 h-6 flex items-center justify-center">
                        {isSelected ? (
                          <CheckCircle2 size={22} className="text-blue-600" aria-hidden="true" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-slate-200 group-hover:border-slate-300 transition-colors" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Bottom Interface Actions */}
      <footer className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
        <button
          onClick={handleBack}
          className="w-full sm:w-auto px-5 py-2.5 border border-slate-200 bg-white text-slate-700 rounded-xl font-medium text-sm hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          Cancel
        </button>

        <button
          disabled={!hasSelection}
          onClick={handleAssign}
          className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Assign Assessment
        </button>
      </footer>
    </main>
  );
};

export default AssignCandidates;