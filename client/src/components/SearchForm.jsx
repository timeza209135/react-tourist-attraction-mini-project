function SearchForm({ searchKeyword, onSearchKeywordChange }) {
  return (
    <form className="w-full" onSubmit={(event) => event.preventDefault()}>
      <label
        htmlFor="attraction-search"
        className="mb-2 block text-sm text-gray-800"
      >
        ค้นหาที่เที่ยว
      </label>
      <input
        id="attraction-search"
        type="search"
        value={searchKeyword}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        onChange={(event) => onSearchKeywordChange(event.target.value)}
        className="w-full border-b border-gray-300 bg-transparent py-2 text-center text-gray-700 outline-none placeholder:text-gray-400"
      />
    </form>
  );
}

export default SearchForm;
