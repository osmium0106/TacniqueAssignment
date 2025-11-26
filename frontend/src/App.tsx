import { useState, useEffect } from 'react';
import './App.css';
import { Sidebar } from './components/Sidebar';
import { CandidateCard } from './components/CandidateCard';
import { Pagination } from './components/Pagination';
import type { Candidate } from './types/candidate';

function App() {
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filters state
  const [applicationTypeFilters, setApplicationTypeFilters] = useState<string[]>([]);
  const [sourceFilters, setSourceFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('last_activity');
  const [sortOrder, setSortOrder] = useState('desc');

  // Fetch candidates from backend API
  const fetchCandidates = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        per_page: '5',
        sort_by: sortBy,
        sort_order: sortOrder,
      });

      // Add search parameter
      if (searchValue.trim()) {
        params.append('search', searchValue.trim());
      }

      // Add application type filters
      applicationTypeFilters.forEach(filter => {
        params.append('application_type', filter);
      });

      // Add source filters
      sourceFilters.forEach(filter => {
        params.append('source', filter);
      });

      const response = await fetch(`http://localhost:8000/api/candidates?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      setCandidates(data.candidates);
      setTotalPages(data.total_pages);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setCandidates([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when dependencies change
  useEffect(() => {
    fetchCandidates();
  }, [currentPage, searchValue, applicationTypeFilters, sourceFilters, sortBy, sortOrder]);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1); // Reset to page 1 on new search
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleApplicationTypeChange = (filters: string[]) => {
    setApplicationTypeFilters(filters);
    setCurrentPage(1); // Reset to page 1 on filter change
  };

  const handleSourceChange = (filters: string[]) => {
    setSourceFilters(filters);
    setCurrentPage(1); // Reset to page 1 on filter change
  };

  const handleSortChange = (newSortBy: string, newSortOrder: string) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    setCurrentPage(1); // Reset to page 1 on sort change
  };

  return (
    <div className="min-h-screen bg-[#f7f8f7]">
      {/* Page Title */}
      <h1 className="text-[34.59px] font-normal text-[#15372c] px-6 pt-4 pb-3 leading-[46.67px]">All Candidates</h1>

      <div className="flex">
        {/* Sidebar with pre-built components */}
        <Sidebar 
          searchValue={searchValue} 
          onSearchChange={handleSearchChange}
          applicationTypeFilters={applicationTypeFilters}
          onApplicationTypeChange={handleApplicationTypeChange}
          sourceFilters={sourceFilters}
          onSourceChange={handleSourceChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
        />

        {/* Main Content */}
        <main className="flex-1 px-6">

          {/* Results Summary */}
          <div className="mb-4 flex items-center gap-4 mt-[9px]">
            <p className="text-[13.8px] text-[#222222]">
              {loading ? 'Loading...' : `Showing ${total} candidate applications`}
            </p>
            {/* TODO: Add action buttons (Generate Report, Add Candidate, Bulk Actions) */}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              Error: {error}
            </div>
          )}

          {/* Candidate List Header */}
          <div className="bg-neutral-50 border border-[#e1e1e1] border-b-0 rounded-t mb-0">
            <div className="grid grid-cols-[360px_1fr] h-[40px]">
              <div className="px-[15px] text-[12.4px] font-normal text-[#909090] flex items-center border-r border-[#e1e1e1]">Name</div>
              <div className="px-[15px] text-[12.4px] font-normal text-[#909090] flex items-center">Job/Status</div>
            </div>
          </div>

          {/* Candidate List */}
          {loading ? (
            <div className="text-center text-gray-500 py-8 bg-white border border-[#e1e1e1]">
              Loading candidates...
            </div>
          ) : candidates.length > 0 ? (
            <div className="bg-white border-l border-r border-[#e1e1e1]">
              {candidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8 bg-white border border-[#e1e1e1]">
              No candidates found.
            </p>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
