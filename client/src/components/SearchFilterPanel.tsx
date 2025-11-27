import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

interface FilterOption {
  label: string;
  value: string;
}

interface FilterSection {
  title: string;
  options: FilterOption[];
}

interface SearchFilterPanelProps {
  filters: {
    jobTypes: string[];
    experienceLevels: string[];
    locations: string[];
  };
  onFilterChange: (filters: {
    jobTypes: string[];
    experienceLevels: string[];
    locations: string[];
  }) => void;
  onClearAll: () => void;
}

const JOB_TYPES: FilterOption[] = [
  { label: "Remote", value: "remote" },
  { label: "Onsite", value: "onsite" },
  { label: "Hybrid", value: "hybrid" },
];

const EXPERIENCE_LEVELS: FilterOption[] = [
  { label: "Fresher", value: "fresher" },
  { label: "0-1 Years", value: "0-1 years" },
  { label: "1-3 Years", value: "1-3 years" },
];

export function SearchFilterPanel({
  filters,
  onFilterChange,
  onClearAll,
}: SearchFilterPanelProps) {
  const [openSections, setOpenSections] = useState<string[]>([
    "Job Type",
    "Experience Level",
  ]);

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleJobTypeChange = (value: string, checked: boolean) => {
    const newJobTypes = checked
      ? [...filters.jobTypes, value]
      : filters.jobTypes.filter((t) => t !== value);
    onFilterChange({ ...filters, jobTypes: newJobTypes });
  };

  const handleExperienceChange = (value: string, checked: boolean) => {
    const newLevels = checked
      ? [...filters.experienceLevels, value]
      : filters.experienceLevels.filter((l) => l !== value);
    onFilterChange({ ...filters, experienceLevels: newLevels });
  };

  const hasActiveFilters =
    filters.jobTypes.length > 0 ||
    filters.experienceLevels.length > 0 ||
    filters.locations.length > 0;

  const FilterGroup = ({
    title,
    options,
    selectedValues,
    onChange,
  }: {
    title: string;
    options: FilterOption[];
    selectedValues: string[];
    onChange: (value: string, checked: boolean) => void;
  }) => {
    const isOpen = openSections.includes(title);

    return (
      <Collapsible open={isOpen} onOpenChange={() => toggleSection(title)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2" data-testid={`button-filter-${title.toLowerCase().replace(" ", "-")}`}>
          <span className="font-medium text-sm">{title}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2 pb-4">
          {options.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={`${title}-${option.value}`}
                checked={selectedValues.includes(option.value)}
                onCheckedChange={(checked) =>
                  onChange(option.value, checked as boolean)
                }
                data-testid={`checkbox-${title.toLowerCase().replace(" ", "-")}-${option.value.replace(" ", "-")}`}
              />
              <Label
                htmlFor={`${title}-${option.value}`}
                className="text-sm font-normal cursor-pointer"
                data-testid={`label-${title.toLowerCase().replace(" ", "-")}-${option.value.replace(" ", "-")}`}
              >
                {option.label}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  };

  return (
    <div className="space-y-4" data-testid="panel-filters">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">Filters</h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="gap-1 h-8"
            data-testid="button-clear-filters"
          >
            <X className="h-3 w-3" />
            Clear All
          </Button>
        )}
      </div>

      <Separator />

      <div className="space-y-1">
        <FilterGroup
          title="Job Type"
          options={JOB_TYPES}
          selectedValues={filters.jobTypes}
          onChange={handleJobTypeChange}
        />

        <Separator />

        <FilterGroup
          title="Experience Level"
          options={EXPERIENCE_LEVELS}
          selectedValues={filters.experienceLevels}
          onChange={handleExperienceChange}
        />
      </div>
    </div>
  );
}
