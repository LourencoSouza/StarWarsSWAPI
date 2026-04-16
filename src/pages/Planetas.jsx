import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import Loading from "./Loading"; 
import "./Planetas.css";

export const Planetas = () => {
  const [planetas, setPlanetas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [detalhesMap, setDetalhesMap] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlanetas = async () => {
      try {
        const resposta = await fetch("https://swapi.tech/api/planets");
        if (!resposta.ok) throw new Error("Erro ao buscar planetas");
        const dados = await resposta.json();
        const primeiros = dados.results.slice(0, 10);
        setPlanetas(primeiros);

        const detalhesPromises = primeiros.map(async (planeta) => {
          const res = await fetch(planeta.url);
          const dados = await res.json();
          return { url: planeta.url, detalhes: dados.result.properties };
        });

        const detalhes = await Promise.all(detalhesPromises);
        const detalhesMapeado = {};
        detalhes.forEach((item) => {
          detalhesMapeado[item.url] = item.detalhes;
        });
        setDetalhesMap(detalhesMapeado);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    };
    fetchPlanetas();
  }, []);

  const imagensPlanetas = {
    "Tatooine": "src/images/planetas/tatooine.jpg",
    "Alderaan": "src/images/planetas/alderaan.jpg",
    "Yavin IV": "src/images/planetas/yavin4.jpg",
    "Hoth": "src/images/planetas/Hoth.jpg",
    "Dagobah": "src/images/planetas/dagobah.jpg",
    "Bespin": "src/images/planetas/bespin.jpg",
    "Endor": "src/images/planetas/endor.jpg",
    "Naboo": "src/images/planetas/naboo.jpg",
    "Coruscant": "src/images/planetas/coruscant.jpg",
    "Kamino": "src/images/planetas/kamino.jpg",
  };

  const traduzirClima = (clima) => {
    const mapa = {
      arid: "árido",
      temperate: "temperado",
      tropical: "tropical",
      frigid: "frígido",
      frozen: "congelado",
      murky: "turvo",
      hot: "quente",
      humid: "úmido",
      polluted: "poluído",
    };
    return clima
      .split(", ")
      .map((c) => mapa[c.trim().toLowerCase()] || c)
      .join(", ");
  };

  const traduzirTerreno = (terreno) => {
    const mapa = {
      desert: "deserto",
      grasslands: "campos",
      mountains: "montanhas",
      forest: "floresta",
      jungle: "selva",
      plains: "planícies",
      hills: "colinas",
      ocean: "oceano",
      swamps: "pântanos",
      ice: "gelo",
      tundra: "tundra",
      rocky: "rochoso",
    };
    return terreno
      .split(", ")
      .map((t) => mapa[t.trim().toLowerCase()] || t)
      .join(", ");
  };

  const handleEnviarEmail = (planeta, detalhes) => {
    const mensagem = 
      `Planeta: ${planeta.name}\n` +
      `Clima: ${traduzirClima(detalhes.climate)}\n` +
      `População: ${detalhes.population}\n` +
      `Terreno: ${traduzirTerreno(detalhes.terrain)}\n` +
      `Diâmetro: ${detalhes.diameter}\n` +
      `Gravidade: ${detalhes.gravity}\n`;

    navigate("/email", { state: { mensagem } });
  };

  if (carregando) return <Loading />;

  return (
    <>
      <Navbar />
      <div className="pagina preta">
        <h1 className="titulo">Aplicação de Pesquisa sobre os Planetas</h1>

        {erro && <p className="erro">Erro: {erro}</p>}

        <div className="grade-planetas">
          {planetas.map((planeta) => {
            const detalhes = detalhesMap[planeta.url];
            const imagem =
              imagensPlanetas[planeta.name] ||
              "https://starwars-visualguide.com/assets/img/big-placeholder.jpg";

            return (
              <div
                key={planeta.url}
                className="card-planeta"
                title={planeta.name}
                onClick={() => handleEnviarEmail(planeta, detalhes)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={imagem}
                  alt={planeta.name}
                  className="imagem-planeta-grande"
                  onError={(e) => {
                    e.target.src =
                      "https://starwars-visualguide.com/assets/img/big-placeholder.jpg";
                  }}
                />
                <div className="info-hover">
                  <h2>{planeta.name}</h2>
                  {detalhes && (
                    <>
                      <p><strong>Clima:</strong> {traduzirClima(detalhes.climate)}</p>
                      <p><strong>População:</strong> {detalhes.population}</p>
                      <p><strong>Terreno:</strong> {traduzirTerreno(detalhes.terrain)}</p>
                      <p><strong>Diâmetro:</strong> {detalhes.diameter}</p>
                      <p><strong>Gravidade:</strong> {detalhes.gravity}</p>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
