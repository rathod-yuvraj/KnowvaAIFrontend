import { Link } from "react-router-dom";

function ArticleCard({ article }) {
  return (
    <div>
      <h3>
        <Link to={`/article/${article.id}`}>{article.title}</Link>
      </h3>
      <p>{article.summary}</p>
      <small>{article.authorName} | {article.category}</small>
    </div>
  );
}

export default ArticleCard;