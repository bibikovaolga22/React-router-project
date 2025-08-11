import "./App.css";
import { Routes, Route } from "react-router-dom";
import Main from "./components/pages/mainPage";
import ArticleListPage from "./components/pages/atricleListPage";
import ArticlePage from "./components/pages/articlePage";
import Bobtail from "./assets/american-bobtail.png";
import MainCoon from "./assets/maine-coon.png";
import Bombay from "./assets/bombay.png";
import Ragdoll from "./assets/ragdoll.png";
function App() {
  const catsInfo = [
    {
      id: 1,
      image: Bobtail,
      title: "American Bobtail",
      characteristics:
        "The American Bobtail bears a distinct resemblance to a bobtailed wildcat. From her markings and alert, hunter’s gaze to her short, expressive tail, her appearance suggests a scaled-down version of that wild cat.",
      description:
        "The American Bobtail is an athletic breed that looks like a bobtailed wildcat and has many dog-like tendencies.",
    },
    {
      id: 2,
      image: MainCoon,
      title: "Maine Coon",
      characteristics:
        "The most recognizable characteristics of adult Maine Coon cats are their large size and long, bushy tail. Their paws are big and well-tufted to be suitable for walking in snow, as can be seen in both adult and kitten Maine Coon cats. In addition, their ears are tufted, often with points of hair at the tips.",
      description:
        "Maine Coon cats are gentle natured and friendly, making them good companions. They are often tenderly playful and curious, making them kitten-like throughout their lives.",
    },
    {
      id: 3,
      image: Bombay,
      title: "Bombay",
      characteristics:
        "The Bombay is an easy-going, yet energetic cat. She does well in quiet apartments where she’s the center of attention as well as in lively homes with children and other pets.",
      description:
        "Bombays are smart and learn tricks quickly, so keep them entertained by teaching them new tricks and providing them interactive toys to play with.",
    },
    {
      id: 4,
      image: Ragdoll,
      title: "Ragdoll",
      characteristics:
        "Ragdolls are one of the largest domestic cat breeds. They have a large head in a softer wedge shape than the sharp angular face of the Siamese.",
      description:
        "They may come when called and can even learn to play fetch. This sweet but playful feline prefers to remain on the same level as her people, rather than perched atop a bookcase or shelf. She’s good with children, other cats and dogs.",
    },
  ];
  return (
    <>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route
          path="/articleListPage"
          element={<ArticleListPage catsInfo={catsInfo} />}
        />

        <Route
          path="/articleListPage/:id"
          element={<ArticlePage catsInfo={catsInfo} />}
        />
      </Routes>
    </>
  );
}

export default App;
