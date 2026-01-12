const CategoryFilter = ({ category, setCategory }) => {
  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="filter"
    >
      <option value="All">All</option>
      <option value="Category A">Category A</option>
      <option value="Category B">Category B</option>
      <option value="Category C">Category C</option>
    </select>
  );
};

export default CategoryFilter;
