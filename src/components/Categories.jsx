function Categories({ categories, selected, setSelected }) {
  return (
    <div className="categories">
      <button
        className={selected === "" ? "active" : ""}
        onClick={() => setSelected("")}
      >
        All
      </button>

      {categories.map(cat => (
        <button
          key={cat}
          className={selected === cat ? "active" : ""}
          onClick={() => setSelected(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
};

export default Categories;
