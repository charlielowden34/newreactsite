import logo from "../logo.webp";
import HomeContent from "../components/home/HomeSections";

const Home = () => {
  return (
    <>
      <title>Home</title>
      <meta
        name="description"
        content="A modern, responsive React site built around clarity and speed."
      />
      <meta property="og:title" content="Home | New React Site" />
      <meta property="og:image" content={logo} />
      <main id="main">
        <HomeContent />
      </main>
    </>
  );
};

export default Home;
