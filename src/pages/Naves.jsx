import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";  
import { Navbar } from "../components/Navbar";
import Loading from "./Loading"; 
import "./Naves.css";

export const Naves = () => {
  const [naves, setNaves] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [detalhesMap, setDetalhesMap] = useState({});

  const navigate = useNavigate(); 

  useEffect(() => {
    const fetchNaves = async () => {
      try {
        const resposta = await fetch("https://swapi.tech/api/starships");
        if (!resposta.ok) throw new Error("Erro ao buscar as naves");
        const dados = await resposta.json();
        const primeiras = dados.results.slice(0, 10);
        setNaves(primeiras);

        const detalhesPromises = primeiras.map(async (nave) => {
          const res = await fetch(nave.url);
          const dados = await res.json();
          return { url: nave.url, detalhes: dados.result.properties };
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

    fetchNaves();
  }, []);

  const imagensNaves = {
    "CR90 corvette": "src/images/Naves/cr90.jpg",
    "Star Destroyer": "src/images/Naves/stardestroyer.jpg",
    "Sentinel-class landing craft": "src/images/Naves/sentinelclass.jpg",
    "Death Star": "src/images/Naves/deathstar.jpg",
    "Millennium Falcon": "src/images/Naves/millenium.jpg",
    "Y-wing": "src/images/Naves/ywing.jpg",
    "X-wing": "src/images/Naves/x-wing.jpg",
    "TIE Advanced x1": "src/images/Naves/TIEx1.jpg",
    "Executor": "src/images/Naves/executor.jpg",
    "Rebel transport": "src/images/Naves/rebel.jpg",
  };

  
  const handleEnviarEmail = (nave, detalhes) => {
    const mensagem = `
Nave: ${nave.name}
Modelo: ${detalhes.model}
Passageiros: ${detalhes.passengers}
Tripulação: ${detalhes.crew}
Velocidade Atmosférica: ${detalhes.max_atmosphering_speed}
Comprimento: ${detalhes.length}
Créditos: ${detalhes.cost_in_credits}
Carga: ${detalhes.cargo_capacity}
Consumo: ${detalhes.consumables}
`;

    navigate("/email", { state: { mensagem } });
  };

  if (carregando) return <Loading />;

  return (
    <>
      <Navbar />
      <div className="pagina">
        <h1 className="titulo">Aplicação de Pesquisa sobre as Naves</h1>

        {erro && <p className="erro">Erro: {erro}</p>}

        <div className="grade-personagens">
          {naves.map((nave) => {
            const detalhes = detalhesMap[nave.url];
            const imagem =
              imagensNaves[nave.name] ||
              "https://starwars-visualguide.com/assets/img/big-placeholder.jpg";

            return (
              <div
                key={nave.url}
                className="card-personagem"
                title={nave.name}
                onClick={() => handleEnviarEmail(nave, detalhes)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={imagem}
                  alt={nave.name}
                  className="imagem-personagem-grande"
                  onError={(e) => {
                    e.target.src =
                      "https://starwars-visualguide.com/assets/img/big-placeholder.jpg";
                  }}
                />
                <div className="info-hover">
                  <h2>{nave.name}</h2>
                  {detalhes && (
                    <>
                      <p><strong>Modelo:</strong> {detalhes.model}</p>
                      <p><strong>Passageiros:</strong> {detalhes.passengers}</p>
                      <p><strong>Tripulação:</strong> {detalhes.crew}</p>
                      <p><strong>Vel. Atmosférica:</strong> {detalhes.max_atmosphering_speed}</p>
                      <p><strong>Comprimento:</strong> {detalhes.length}</p>
                      <p><strong>Créditos:</strong> {detalhes.cost_in_credits}</p>
                      <p><strong>Carga:</strong> {detalhes.cargo_capacity}</p>
                      <p><strong>Consumo:</strong> {detalhes.consumables}</p>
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
