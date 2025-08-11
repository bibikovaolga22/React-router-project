import { Link, useNavigate } from "react-router-dom";

import styles from "./styles.module.css";
function ArticleListPage({ catsInfo }) {
  const navigate = useNavigate();
  return (
    <section className={styles.menu}>
      <button onClick={() => navigate("/")}>Back to list</button>
      <h1>Find Your Cat</h1>
      <ul>
        {catsInfo.map((cat) => (
          <li key={cat.id}>
            <img
              src={cat.image}
              alt=""
              styles={{
                height: "200px",
                width: "200px",
              }}
            />
            <Link to={`/articleListPage/${cat.id}`}>{cat.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ArticleListPage;
