import useCategories from "../hooks/useCategories";

function Filter({ selectedCategory, setSelectedCategory }) {
  const categories = useCategories();

  return (
    <div className="filter">
      <button
        onClick={() => setSelectedCategory("all")}
        className={selectedCategory === "all" ? "active" : ""}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={selectedCategory === cat ? "active" : ""}
        >
          {cat}
        </button>
      ))}
    </div>
  )
};

export default Filter;