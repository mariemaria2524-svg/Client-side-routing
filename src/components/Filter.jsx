function Filter({ setSort }) {
  return (
    <select onChange={(e) => setSort(e.target.value)}>
      <option value="">No sort</option>
      <option value="low">Price: Low → High</option>
      <option value="high">Price: High → Low</option>
    </select>
  )
};

export default Filter;
