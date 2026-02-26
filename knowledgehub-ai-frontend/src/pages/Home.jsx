import { useEffect, useState } from "react";
import api from "../services/api";
import ArticleCard from "../components/ArticleCard";

function Home() {
  const [articles, setArticles] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  const fetchArticles = async () => {
    const res = await api.get("/articles", {
      params: { keyword, category },
    });
    setArticles(res.data.data || res.data);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return (
    <div>
      <h2>All Articles</h2>

      <input
        placeholder="Search..."
        onChange={(e) => setKeyword(e.target.value)}
      />
      <input
        placeholder="Category"
        onChange={(e) => setCategory(e.target.value)}
      />
      <button onClick={fetchArticles}>Search</button>

      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  );
}

export default Home;