export default async function handler(req, res) {
  const query =
    'commodity Asia OR "Asian commodity" OR "oil Asia" OR "gold Asia" OR "coal Asia" OR "palm oil" OR "crude oil Asia" OR "metals Asia"';

  const url =
    `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}` +
    `&sortBy=publishedAt&pageSize=30&apiKey=${process.env.NEWS_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=300");

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch news",
    });
  }
}