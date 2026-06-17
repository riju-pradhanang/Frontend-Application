import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Card from "./components/Card.jsx";

function App() {
  const twoCards = [
    { title: "Card A", image: "https://png.pngtree.com/thumb_back/fh260/background/20240522/pngtree-abstract-cloudy-background-beautiful-natural-streaks-of-sky-and-clouds-red-image_15684333.jpg" },
    { title: "Card B", text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Autem, impedit hic sapiente laborum corrupti explicabo accusamus id distinctio delectus dolores aliquam quis rerum fuga exercitationem vero dolor" },
  ];

  const threeCards = [
    { title: "Card 1", text: "One" },
    { title: "Card 2", text: "Two" },
    { title: "Card 3", text: "Three" },
  ];

  return (
    <div className="app-root">
      <Header />

      <main className="content container">
        <section className="card-row two">
          {twoCards.map((c, i) => (
            <Card key={i} title={c.title} text={c.text} />
          ))}
        </section>

        <section className="card-row three">
          {threeCards.map((c, i) => (
            <Card key={i} title={c.title} text={c.text} />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
