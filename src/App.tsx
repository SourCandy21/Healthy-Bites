import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Receitas from "./pages/Receitas";
import Sobre from "./pages/Sobre";
import NutriPage from "./pages/NutriPage";
import "./App.css";



function App() {
  const [pagina, setPagina] = useState("home");

  const renderPage = () => {
    switch (pagina) {
      case "receitas":
        return <Receitas />;

      case "sobre":
        return <Sobre />;

      case "nutri":  
        return <NutriPage />;

      default:
        return <Home onNavigate={setPagina} />;
    }
  };

  return (
  <>
    <Header onNavigate={setPagina} />
    <main>{renderPage()}</main>
  </>
);

}

export default App;
