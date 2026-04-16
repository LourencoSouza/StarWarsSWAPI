import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import { Navbar } from "../components/Navbar";
import Loading from "./Loading"; 
import "./Personagens.css";

export const Personagens = () => {
  const [pessoas, setPessoas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [detalhesMap, setDetalhesMap] = useState({});

  const imagensPersonalizadas = {
    "Luke Skywalker": "src/images/luke.jpg",
    "C-3PO": "src/images/c3po.jpg",
    "R2-D2": "src/images/r2.jpg",
    "Darth Vader": "src/images/darthvader.jpg",
    "Leia Organa": "src/images/organa.jpg",
    "Owen Lars": "src/images/lars.jpg",
    "Beru Whitesun lars": "src/images/whitesun.jpg",
    "R5-D4": "src/images/r54.jpg",
    "Biggs Darklighter": "src/images/biggs.jpg",
    "Obi-Wan Kenobi": "src/images/obiwan.jpg",
  };

  const navigate = useNavigate();

  useEffect(() => {
    const fetchPessoas = async () => {
      try {
        const resposta = await fetch("https://swapi.tech/api/people");
        if (!resposta.ok) throw new Error("Erro ao buscar personagens");
        const dados = await resposta.json();
        const primeiros = dados.results.slice(0, 10);

        setPessoas(primeiros);

        const detalhesPromises = primeiros.map(async (p) => {
          const res = await fetch(p.url);
          const dados = await res.json();
          return { url: p.url, detalhes: dados.result.properties };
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
    fetchPessoas();
  }, []);

  const handleEnviarEmail = (pessoa, detalhes) => {
    const mensagem = `
Personagem: ${pessoa.name}
Altura: ${detalhes.height} cm
Peso: ${detalhes.mass} kg
Cabelo: ${detalhes.hair_color}
Pele: ${detalhes.skin_color}
Olhos: ${detalhes.eye_color}
Gênero: ${detalhes.gender}
Nascimento: ${detalhes.birth_year}
    `;
    navigate("/email", { state: { mensagem } });
  };

  if (carregando) return <Loading />;

  return (
    <>
      <Navbar />
      <div className="pagina preta">
        <h1 className="titulo">Aplicação de pesquisa sobre os Personagens</h1>

        {erro && <p className="erro">{erro}</p>}

        <div className="grade-personagens">
          {pessoas.map((pessoa) => {
            const detalhes = detalhesMap[pessoa.url];
            const imagem =
              imagensPersonalizadas[pessoa.name] ||
              "https://starwars-visualguide.com/assets/img/big-placeholder.jpg";

            return (
              <div
                key={pessoa.url}
                className="card-personagem"
                title={pessoa.name}
                onClick={() => handleEnviarEmail(pessoa, detalhes)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={imagem}
                  alt={pessoa.name}
                  className="imagem-personagem-grande"
                  onError={(e) => {
                    e.target.src =
                      "https://starwars-visualguide.com/assets/img/big-placeholder.jpg";
                  }}
                />
                <div className="info-hover">
                  <h2>{pessoa.name}</h2>
                  {detalhes && (
                    <>
                      <p><strong>Altura:</strong> {detalhes.height} cm</p>
                      <p><strong>Peso:</strong> {detalhes.mass} kg</p>
                      <p><strong>Cabelo:</strong> {detalhes.hair_color}</p>
                      <p><strong>Pele:</strong> {detalhes.skin_color}</p>
                      <p><strong>Olhos:</strong> {detalhes.eye_color}</p>
                      <p><strong>Gênero:</strong> {detalhes.gender}</p>
                      <p><strong>Nascimento:</strong> {detalhes.birth_year}</p>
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
