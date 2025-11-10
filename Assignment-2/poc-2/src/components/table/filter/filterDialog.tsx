"use client";

import * as React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { FilterCategory, FilterOption } from "./filterCategory";
import { Input } from "@/components/ui/input";
import { ListFilter } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";

export type FilterDialogCategory = {
  title: string;
  options: FilterOption[];
};

export type FilterDialogProps = {
  categories: FilterDialogCategory[];
  selectedFilters: Record<string, string[]>;
  onApply: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
};

export const FilterDialog: React.FC<FilterDialogProps> = ({
  categories,
  selectedFilters,
  onApply,
  onReset,
}) => {
  const [tempSelected, setTempSelected] = React.useState(selectedFilters);
  const [open, setOpen] = React.useState(false);

  const handleCategoryChange = (title: string, values: string[]) => {
    setTempSelected((prev) => ({ ...prev, [title]: values }));
  };

  const handleApply = () => {
    onApply(tempSelected);
    setOpen(false);
  };

  const handleReset = () => {
    const cleared = categories.reduce(
      (acc, cat) => ({ ...acc, [cat.title]: [] }),
      {} as Record<string, string[]>
    );
    setTempSelected(cleared);
    onReset?.();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="flex w-auto gap-4 text-gray-500">
          <Button variant="outline" >
            <ListFilter />
            <span>Filters</span>
          </Button>
        </div>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-72 p-4 shadow-lg border rounded-xl bg-white"
      >
        <div className="relative w-full">
          <ListFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Filter by keyword"
            className="pl-9"
          />
        </div>

        <div className="flex flex-col gap-2 mt-4 ">
          <Accordion type="multiple">
            {categories.map((cat) => (
              <FilterCategory
                key={cat.title}
                title={cat.title}
                options={cat.options}
                selectedValues={tempSelected[cat.title] || []}
                onChange={(values) => handleCategoryChange(cat.title, values)}
              />
            ))}
          </Accordion>
        </div>

        <div className="flex justify-end gap-2 border-t pt-3 mt-4">
          <Button
            variant="ghost"
            onClick={handleReset}
            className="text-primary hover:bg-transparent"
          >
            Reset
          </Button>
          <Button onClick={handleApply}>Apply</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
