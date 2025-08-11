import { useParams, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";
function ArticlePage({ catsInfo }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = catsInfo.find((cat) => String(cat.id) === id);

  if (!article) return <p>Article not found!</p>;

  return (
    <section className={styles.content}>
      <button onClick={() => navigate("/articleListPage")}>Back to list</button>
      <div>
        {" "}
        <img src={article.image} alt="" />
      </div>

      <h2>{article.title}</h2>

      <ul>
        <li>
          {" "}
          <h3>Description</h3>
          <p>{article.description}</p>
        </li>
        <li>
          {" "}
          <h3>Characteristics</h3>
          <p>{article.characteristics}</p>
        </li>
      </ul>
    </section>
  );
}

export default ArticlePage;
