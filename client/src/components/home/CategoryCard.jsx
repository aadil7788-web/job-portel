import React from "react";

const CategoryCard = ({ category }) => {
  return (
    <div className="bg-white shadow-md rounded-lg px-6 py-4 text-center cursor-pointer hover:bg-cyan-500 hover:text-white transition duration-300">
      <h3 className="font-semibold text-lg">{category}</h3>
    </div>
  );
};

export default CategoryCard;
