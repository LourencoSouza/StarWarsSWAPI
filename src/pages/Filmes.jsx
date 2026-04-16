import { useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import "./Filmes.css"; 
import Loading from "./Loading"
export const Filmes = () => {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const fetchFilmes = async () => {
      try {
        const resposta = await fetch("http://localhost:3001/api/films");
        if (!resposta.ok) throw new Error("Erro ao buscar filmes");
        const dados = await resposta.json();

      
        const detalhes = await Promise.all(
          dados.results.map(async (filme) => {
            const resFilme = await fetch(filme.url);
            const detalhe = await resFilme.json();
            return detalhe.result.properties;
          })
        );

        setFilmes(detalhes);
      } catch (e) {
        setErro("Não foi possível carregar os filmes.");
      } finally {
        setCarregando(false);
      }
    };

    fetchFilmes();
  }, []);

  const imagensFilmes = {
    1: "/images/filmes/1.jpg",
    2: "/images/filmes/2.jpg",
    3: "/images/filmes/3.jpg",
    4: "/images/filmes/4.jpg",
    5: "/images/filmes/5.jpg",
    6: "/images/filmes/6.jpg",
  };

  if (carregando) return <Loading />;
  return (
    <>
      <Navbar />
      <div className="pagina">
        <h1 className="titulo">Filmes de Star Wars</h1>

        {erro && <p className="erro">{erro}</p>}

        <div className="grade-filmes">
          {filmes.map((filme) => (
            <div key={filme.episode_id} className="card-filme">
              <img
                src={
                  imagensFilmes[filme.episode_id] ||
                  "https://starwars-visualguide.com/assets/img/big-placeholder.jpg"
                }
                alt={filme.title}
                className="imagem-filme"
              />
              <div className="info-hover">
                <h2>{filme.title}</h2>
                <p><strong>Episódio:</strong> {filme.episode_id}</p>
                <p><strong>Diretor:</strong> {filme.director}</p>
                <p><strong>Produtor:</strong> {filme.producer}</p>
                <p><strong>Lançamento:</strong> {new Date(filme.release_date).toLocaleDateString("pt-BR")}</p>
                <p className="sinopse"><strong>Sinopse:</strong> {filme.opening_crawl}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
