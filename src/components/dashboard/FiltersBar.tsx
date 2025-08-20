import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Filter, RefreshCw } from "lucide-react";

interface FiltersBarProps {
  onFiltersChange?: (filters: {
    dateRange: string;
    base: string;
    equipmentType: string;
  }) => void;
}

export function FiltersBar({ onFiltersChange }: FiltersBarProps) {
  const [filters, setFilters] = useState({
    dateRange: "30days",
    base: "all",
    equipmentType: "all"
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: "30days",
      base: "all",
      equipmentType: "all"
    };
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  return (
    <Card className="p-4 mb-6 shadow-tactical">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Filter className="h-4 w-4" />
          Filters:
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date Range */}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <Select value={filters.dateRange} onValueChange={(value) => handleFilterChange("dateRange", value)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="1year">Last year</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Base Selection */}
          <Select value={filters.base} onValueChange={(value) => handleFilterChange("base", value)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Select base" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Bases</SelectItem>
              <SelectItem value="alpha">Base Alpha</SelectItem>
              <SelectItem value="bravo">Base Bravo</SelectItem>
              <SelectItem value="charlie">Base Charlie</SelectItem>
              <SelectItem value="delta">Base Delta</SelectItem>
            </SelectContent>
          </Select>

          {/* Equipment Type */}
          <Select value={filters.equipmentType} onValueChange={(value) => handleFilterChange("equipmentType", value)}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Equipment type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Equipment</SelectItem>
              <SelectItem value="vehicles">Vehicles</SelectItem>
              <SelectItem value="weapons">Weapons</SelectItem>
              <SelectItem value="ammunition">Ammunition</SelectItem>
              <SelectItem value="communications">Communications</SelectItem>
              <SelectItem value="medical">Medical</SelectItem>
              <SelectItem value="supplies">Supplies</SelectItem>
            </SelectContent>
          </Select>

          {/* Reset Button */}
          <Button variant="outline" size="sm" onClick={resetFilters}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>
    </Card>
  );
}