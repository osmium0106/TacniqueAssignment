import { useState } from 'react';
import { SearchInput } from './SearchInput';
import { CollapsibleSection } from './CollapsibleSection';

interface SidebarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  applicationTypeFilters: string[];
  onApplicationTypeChange: (filters: string[]) => void;
  sourceFilters: string[];
  onSourceChange: (filters: string[]) => void;
  sortBy: string;
  sortOrder: string;
  onSortChange: (sortBy: string, sortOrder: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  searchValue, 
  onSearchChange,
  applicationTypeFilters,
  onApplicationTypeChange,
  sourceFilters,
  onSourceChange,
  sortBy,
  sortOrder,
  onSortChange
}) => {
  const [fullTextSearch, setFullTextSearch] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Application type options
  const applicationTypes = [
    { value: 'active', label: 'Active' },
    { value: 'archived', label: 'Archived' }
  ];

  // Source options
  const sources = [
    { value: 'LinkedIn', label: 'LinkedIn' },
    { value: 'Indeed', label: 'Indeed' },
    { value: 'Company Website', label: 'Company Website' },
    { value: 'Referral', label: 'Referral' }
  ];

  // Sort options
  const sortOptions = [
    { value: 'last_activity_desc', label: 'Last Activity (new to old)', sortBy: 'last_activity', sortOrder: 'desc' },
    { value: 'last_activity_asc', label: 'Last Activity (old to new)', sortBy: 'last_activity', sortOrder: 'asc' },
    { value: 'name_asc', label: 'Name (A to Z)', sortBy: 'name', sortOrder: 'asc' },
    { value: 'name_desc', label: 'Name (Z to A)', sortBy: 'name', sortOrder: 'desc' }
  ];

  const currentSortOption = sortOptions.find(opt => opt.sortBy === sortBy && opt.sortOrder === sortOrder);

  const handleApplicationTypeChange = (value: string, checked: boolean) => {
    if (checked) {
      onApplicationTypeChange([...applicationTypeFilters, value]);
    } else {
      onApplicationTypeChange(applicationTypeFilters.filter(filter => filter !== value));
    }
  };

  const handleSourceChange = (value: string, checked: boolean) => {
    if (checked) {
      onSourceChange([...sourceFilters, value]);
    } else {
      onSourceChange(sourceFilters.filter(filter => filter !== value));
    }
  };

  const handleSortSelect = (option: typeof sortOptions[0]) => {
    onSortChange(option.sortBy, option.sortOrder);
    setShowSortDropdown(false);
  };

  const handleResetFilters = () => {
    onApplicationTypeChange([]);
    onSourceChange([]);
    onSearchChange('');
    onSortChange('last_activity', 'desc');
  };

  return (
    <aside className="w-[248px] bg-[#f7f8f7] min-h-screen px-6 pt-2 pb-6">
      {/* Search Input */}
      <SearchInput value={searchValue} onChange={onSearchChange} />

      {/* Full Text Search Toggle */}
      <div className="mt-2">
        <div className="flex items-center gap-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="fullTextSearch"
              checked={fullTextSearch}
              onChange={(e) => setFullTextSearch(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-[50px] h-[25px] bg-[#ccd4d1] rounded-full peer peer-checked:bg-[#047957] peer-focus:ring-2 peer-focus:ring-[#047957]/20 transition-colors duration-200 ease-in-out">
              <div className={`absolute left-0 top-0 w-[25px] h-[25px] bg-white border-[3px] rounded-full transition-transform duration-200 ease-in-out ${fullTextSearch ? 'translate-x-[25px] border-[#047957]' : 'translate-x-0 border-[#ccd4d1]'}`}></div>
            </div>
          </label>
          <label htmlFor="fullTextSearch" className="text-[13px] font-medium text-[#15372c] cursor-pointer leading-[19.5px]">
            Full Text Search
          </label>
        </div>
        <p className="text-[11.6px] text-[#909090] font-light leading-[12px] mt-1">(Includes resumes and notes)</p>
      </div>

      {/* Sort Dropdown */}
      <div className="mt-4 relative">
        <button
          onClick={() => setShowSortDropdown(!showSortDropdown)}
          className="w-full h-[36px] px-3 flex items-center justify-between border border-[#e1e1e1] bg-white rounded text-[14px] text-[#333333] hover:bg-gray-50"
        >
          <span className="truncate">{currentSortOption?.label}</span>
          <svg className="w-3.5 h-3.5 text-[#909090] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {showSortDropdown && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#e1e1e1] rounded shadow-lg z-10">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSortSelect(option)}
                className="w-full px-3 py-2 text-left text-[14px] text-[#333333] hover:bg-gray-50 first:rounded-t last:rounded-b"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Sections */}
      <div className="mt-6">
        <CollapsibleSection title="Application Type">
          <div className="space-y-2">
            {applicationTypes.map((type) => (
              <label key={type.value} className="flex items-center gap-2 text-[13px] text-[#333333] cursor-pointer">
                <input
                  type="checkbox"
                  checked={applicationTypeFilters.includes(type.value)}
                  onChange={(e) => handleApplicationTypeChange(type.value, e.target.checked)}
                  className="w-4 h-4 text-[#047957] bg-white border border-[#ccd4d1] rounded focus:ring-[#047957] focus:ring-2"
                />
                <span>{type.label}</span>
              </label>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Source">
          <div className="space-y-2">
            {sources.map((source) => (
              <label key={source.value} className="flex items-center gap-2 text-[13px] text-[#333333] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sourceFilters.includes(source.value)}
                  onChange={(e) => handleSourceChange(source.value, e.target.checked)}
                  className="w-4 h-4 text-[#047957] bg-white border border-[#ccd4d1] rounded focus:ring-[#047957] focus:ring-2"
                />
                <span>{source.label}</span>
              </label>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Jobs">
          <p className="text-[11px] text-[#909090] italic">Filter options would be populated from job data</p>
        </CollapsibleSection>

        <CollapsibleSection title="CRM">
          <p className="text-[11px] text-[#909090] italic">CRM filter options would go here</p>
        </CollapsibleSection>

        <CollapsibleSection title="Profile Details">
          <p className="text-[11px] text-[#909090] italic">Profile filter options would go here</p>
        </CollapsibleSection>

        <CollapsibleSection title="Responsibility">
          <p className="text-[11px] text-[#909090] italic">Responsibility filter options would go here</p>
        </CollapsibleSection>

        <CollapsibleSection title="Pipeline Tasks">
          <p className="text-[11px] text-[#909090] italic">Pipeline task filters would go here</p>
        </CollapsibleSection>

        <CollapsibleSection title="Education">
          <p className="text-[11px] text-[#909090] italic">Education filter options would go here</p>
        </CollapsibleSection>
      </div>

      {/* Reset Filters Button */}
      <button 
        onClick={handleResetFilters}
        className="mt-6 w-full px-4 py-2 text-[#3574d6] text-[13.9px] font-light flex items-center justify-center gap-2 hover:underline"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span>Reset Filters</span>
      </button>
    </aside>
  );
};
