import MiniChart from "./MiniChart";

export default function CryptoCard({ crypto }) {
  const positive = crypto.price_change_percentage_24h >= 0;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-yellow-400 transition-all">
      <div className="flex items-center gap-3 mb-3">
        <img src={crypto.image} alt={crypto.name} className="w-10 h-10" />
        <div>
          <p className="font-bold text-white">{crypto.name}</p>
          <p className="text-gray-400 text-sm uppercase">{crypto.symbol}</p>
        </div>
      </div>
      <p className="text-2xl font-bold text-white mb-1">
        ${crypto.current_price.toLocaleString()}
      </p>
      <p className={`text-sm font-semibold mb-3 ${positive ? "text-green-400" : "text-red-400"}`}>
        {positive ? "▲" : "▼"} {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}% (24h)
      </p>
      <MiniChart data={crypto.sparkline_in_7d?.price || []} positive={positive} />
      <p className="text-gray-500 text-xs mt-3">
        Market Cap: ${(crypto.market_cap / 1e9).toFixed(2)}B
      </p>
    </div>
  );
}