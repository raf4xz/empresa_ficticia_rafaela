import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css"
import Menu from "./components/Menu";
import Banner from "./components/Banner";
import Rodape from "./components/Footer";
import Home from "./pages/Home";
import Servicos from "./pages/Servico";
import Contato from "./pages/Contato";
// import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Banner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/contato" element={<Contato />} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
      <Rodape />
    </BrowserRouter>
  );
}

export default App;
