import React from "react";
import categories from "../../data/categories";
import CategoryCard from "./CategoryCard";

const CategorySection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategorySection;
