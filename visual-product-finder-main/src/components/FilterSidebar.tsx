import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card } from "@/components/ui/card";

interface FilterSidebarProps {
  selectedRange: string;
  onRangeChange: (range: string) => void;
}

export const FilterSidebar = ({ selectedRange, onRangeChange }: FilterSidebarProps) => {
  return (
    <Card className="p-6 sticky top-6">
      <h3 className="font-semibold text-lg mb-4">Filter by Similarity</h3>
      <RadioGroup value={selectedRange} onValueChange={onRangeChange}>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all" className="cursor-pointer">All Results</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="90" id="90" />
            <Label htmlFor="90" className="cursor-pointer">90% and above</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="80" id="80" />
            <Label htmlFor="80" className="cursor-pointer">80% - 90%</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="70" id="70" />
            <Label htmlFor="70" className="cursor-pointer">70% - 80%</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="60" id="60" />
            <Label htmlFor="60" className="cursor-pointer">Below 70%</Label>
          </div>
        </div>
      </RadioGroup>
    </Card>
  );
};
