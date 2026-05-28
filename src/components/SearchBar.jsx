export default function SearchBar({ search, setSearch }) {
  return (
    <div className="max-w-md mx-auto">
      <input
        type="text"
        placeholder="Search Bitcoin, Ethereum..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-yellow-400"
      />
    </div>
  );
}