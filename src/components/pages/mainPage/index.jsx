import { Link } from "react-router-dom";
import styles from "./styles.module.css";
function Main() {
  return (
    <main className={styles.main}>
      <h1>Welcome to "Who is your cat really" blog</h1>
      <p>
        Who is your cat really is your go-to guide for discovering the unique
        traits, history, and personality of your feline friend. This blog helps
        cat lovers identify their pet’s breed through visual features, behavior
        patterns, and genetic insights. Whether your cat is a purebred, a mix,
        or a mystery, you’ll find breed profiles, tips on distinguishing
        physical characteristics, and fun facts about origins. From fluffy
        Persians to sleek Siamese, each post explores what makes every breed
        special. Perfect for new cat owners or curious enthusiasts, this blog
        celebrates the diversity of cats while helping you understand and
        appreciate your pet even more.
      </p>
      <ul>
        <li>
          <Link to="/articleListPage">See menu</Link>
        </li>
      </ul>
    </main>
  );
}
export default Main;
