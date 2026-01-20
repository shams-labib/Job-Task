import React, { useState, useEffect } from "react";

const App = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    country: "us",
    category: "technology",
  });

  const fetchNews = async () => {
    setLoading(true);

    const url = `http://localhost:5000/api/news?country=${filters.country}&category=${filters.category}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      setNews(data.articles || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-5 md:p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-10 text-blue-700">
          Daily News Portal
        </h1>

        {/* Filters Section */}
        <div className="bg-white p-5 rounded-xl shadow-md mb-10 flex flex-wrap gap-5 justify-center items-end">
          <div>
            <label className="block text-sm font-bold mb-1">Country</label>
            <select
              className="border p-2 rounded w-40"
              value={filters.country}
              onChange={(e) =>
                setFilters({ ...filters, country: e.target.value })
              }
            >
              <option value="us">USA</option>
              <option value="in">India</option>
              <option value="gb">UK</option>
              <option value="ca">Canada</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Category</label>
            <select
              className="border p-2 rounded w-40"
              value={filters.category}
              onChange={(e) =>
                setFilters({ ...filters, category: e.target.value })
              }
            >
              <option value="technology">Tech</option>
              <option value="business">Business</option>
              <option value="sports">Sports</option>
              <option value="health">Health</option>
            </select>
          </div>
          <button
            onClick={fetchNews}
            className="bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700 transition"
          >
            Apply Filters
          </button>
        </div>

        {/* News Display */}
        {loading ? (
          <div className="text-center text-xl">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.length > 0 ? (
              news.map((article, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow overflow-hidden border"
                >
                  <img
                    src={article.urlToImage}
                    alt="news"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <span className="text-xs font-bold text-blue-500 uppercase">
                      {article.category}
                    </span>
                    <h2 className="text-xl font-bold mt-2 mb-2 line-clamp-2">
                      {article.title}
                    </h2>
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {article.description}
                    </p>
                    <div className="mt-4 flex justify-between items-center border-t pt-3">
                      <span className="text-xs text-gray-500">
                        {article.sourceName}
                      </span>
                      <a
                        href={article.url}
                        target="_blank"
                        className="text-blue-600 font-bold text-sm"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-3 text-gray-500">
                No news found for this filter.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
