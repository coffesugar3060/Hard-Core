import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, X } from "lucide-react";
import { CATEGORY_LABELS, INTENSITY_LABELS } from "@/lib/tasks";
import type { TaskCategoryType, TaskIntensityType } from "@shared/schema";

interface FilterControlsProps {
  selectedIntensity?: TaskIntensityType;
  setSelectedIntensity: (intensity?: TaskIntensityType) => void;
  selectedCategory?: TaskCategoryType;
  setSelectedCategory: (category?: TaskCategoryType) => void;
}

export function FilterControls({
  selectedIntensity,
  setSelectedIntensity,
  selectedCategory,
  setSelectedCategory,
}: FilterControlsProps) {
  const hasFilters = selectedIntensity || selectedCategory;

  const clearFilters = () => {
    setSelectedIntensity(undefined);
    setSelectedCategory(undefined);
  };

  return (
    <Card className="bg-card/50 backdrop-blur">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={selectedIntensity || "all"}
              onValueChange={(value) =>
                setSelectedIntensity(value === "all" ? undefined : (value as TaskIntensityType))
              }
            >
              <SelectTrigger className="w-[140px]" data-testid="select-intensity">
                <SelectValue placeholder="Intensity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Intensities</SelectItem>
                {Object.entries(INTENSITY_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={selectedCategory || "all"}
              onValueChange={(value) =>
                setSelectedCategory(value === "all" ? undefined : (value as TaskCategoryType))
              }
            >
              <SelectTrigger className="w-[140px]" data-testid="select-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground"
                data-testid="button-clear-filters"
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
