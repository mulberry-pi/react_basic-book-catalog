function SearchForm() {
  return (
    <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
      <input type="text" placeholder="Search books..." style={{ padding: '8px' }} />
      <button style={{ padding: '8px 16px' }}>Search</button>
    </div>
  );
}
export default SearchForm;