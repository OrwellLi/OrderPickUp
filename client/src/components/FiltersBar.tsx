import { SlidersHorizontal, ArrowUpDown, Heart } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface FiltersBarProps {
  coffeeShopsCount: number;
  selectedCategory?: string;
  selectedBrand?: string;
  onCategoryChange?: (value: string) => void;
  onBrandChange?: (value: string) => void;
  t: (key: string) => string;
}

export default function FiltersBar({
  coffeeShopsCount,
  selectedCategory = "Кофе",
  selectedBrand = "Все кофейни",
  onCategoryChange,
  onBrandChange,
  t,
}: FiltersBarProps) {
  return (
    <div className="px-5 pt-3 pb-3 bg-background/90 rounded-2xl border mx-4 shadow flex flex-col gap-1">
      <div className="flex items-center justify-between gap-3">
        <Button
          size="icon"
          variant="ghost"
          data-testid="button-filters"
          className="rounded-full"
          onClick={() => console.log("Filters clicked")}
        >
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2 flex-1">
          <Button
            size="icon"
            variant="ghost"
            data-testid="button-sort"
            className="rounded-full"
            onClick={() => console.log("Sort clicked")}
          >
            <ArrowUpDown className="w-5 h-5" />
          </Button>
          <Select value={selectedCategory} onValueChange={onCategoryChange}>
            <SelectTrigger
              className="w-auto px-4 bg-muted border-0 h-9 rounded-full text-sm"
              data-testid="select-category"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Кофе">{t("coffee.menu")}</SelectItem>
              <SelectItem value="Чай">{t("coffee.tea") ?? "Чай"}</SelectItem>
              <SelectItem value="Десерты">{t("coffee.desserts") ?? "Десерты"}</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedBrand} onValueChange={onBrandChange}>
            <SelectTrigger
              className="w-auto px-4 bg-muted border-0 h-9 rounded-full text-sm"
              data-testid="select-brand"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Все кофейни">{t("coffee.shops")}</SelectItem>
              <SelectItem value="Bon!">Bon!</SelectItem>
              <SelectItem value="B&L">Beans & Leaves</SelectItem>
              <SelectItem value="Coffeetime">Coffeetime</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 ml-1">
        <Heart className="w-5 h-5 text-muted-foreground" />
        <span className="font-medium text-sm" data-testid="text-count">
          {t("coffee.found")} {coffeeShopsCount} {t("coffee.shops")}
        </span>
      </div>
    </div>
  );
}
