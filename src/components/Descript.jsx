import { useEffect, useState } from 'react';
import '/src/pages/Intro.css';

function Descript() {
    return (
      <div className="star-wars-intro">
        <div className="crawl">
          <div className="title">
            <p>Projeto React</p>
            <h1> Bem Vindo Jovem Padawan!</h1>
          </div>

          <p>Este é um projeto criado com React, JavaScript e Router no intuito de fornecer a você informações sobre o rico universo de Star Wars.</p>
          <p>Neste projeto você encontra informações sobre personagens, planetas, naves e filmes da franquia.</p>
          <p>As APIs estão organizadas em páginas separadas e podem ser acessadas tanto pela Navbar quanto por pesquisa do google.</p>
          <p>Realizamos esse Projeto afim de reforçar nossos aprendizados em react e suas aplicações</p>
          <p>O objetvo desse projeto é implementar a utilização de APIs ao mesmo tempo em que entregamos para nossos usuários uma experiência pelo universo de Star Wars.</p>
          <p>Para a exportação utilizamos o EmailJS, que envia os resultados por email.</p>
          <h1>QUE A FORÇA ESTEJA COM VOCê!!!</h1>
        </div>
      </div>
  );
}

export default Descript;
