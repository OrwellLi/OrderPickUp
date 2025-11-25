import FiltersBar from "../FiltersBar";

export default function FiltersBarExample() {
  return (
    <div className="bg-background p-4">
      <FiltersBar
        coffeeShopsCount={27}
        onCategoryChange={(val) => console.log("Category:", val)}
        onBrandChange={(val) => console.log("Brand:", val)}
      />
    </div>
  );
}
