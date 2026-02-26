import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    api.get(`/articles/${id}`).then((res) => {
      setArticle(res.data.data || res.data);
    });
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div>
      <h1>{article.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: article.content }} />
      <p>Author: {article.authorName}</p>
    </div>
  );
}

export default ArticleDetail;