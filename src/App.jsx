import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import CryptoCard from "./components/CryptoCard";

export default function App() {
  const [cryptos, setCryptos] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://api.coingecko.com/api/v3/coins/markets", {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 20,
          page: 1,
          sparkline: true,
        },
      })
      .then((res) => { setCryptos(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = cryptos.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <h1 className="text-4xl font-bold text-center mb-2 text-yellow-400">
        💰 Crypto Tracker
      </h1>
      <p className="text-center text-gray-400 mb-8">
        Live prices powered by CoinGecko
      </p>
      <SearchBar search={search} setSearch={setSearch} />
      {loading ? (
        <p className="text-center text-gray-400 mt-20">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
          {filtered.map((c) => <CryptoCard key={c.id} crypto={c} />)}
        </div>
      )}
    </div>
  );
}