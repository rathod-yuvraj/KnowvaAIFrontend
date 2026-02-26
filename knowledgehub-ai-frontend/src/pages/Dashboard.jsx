import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    api.get("/articles?author=me").then((res) => {
      setArticles(res.data.data || res.data);
    });
  }, []);

  const deleteArticle = async (id) => {
    await api.delete(`/articles/${id}`);
    setArticles(articles.filter((a) => a.id !== id));
  };

  return (
    <div>
      <h2>My Articles</h2>
      {articles.map((a) => (
        <div key={a.id}>
          <h4>{a.title}</h4>
          <button onClick={() => deleteArticle(a.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;