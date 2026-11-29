import Section from "../components/Section";
import Card from "../components/Card";
import Button from "../components/Button";
import Badge from "../components/Badge";
import "./Home.css";
import "./Projetos.css";

import imagemInicio from "../assets/AquaMonitor1.jpeg";
import imagemModulo from "../assets/AquaMonitor2.jpeg";
import imagemGrafico from "../assets/AquaMonitor3.jpeg";
import { useState } from "react";
import Cabecalho from "../components/Cabecalho";

const featuredProject = {
  title: "AquaMonitor",
  stack: ["Kotlin", "Spring Boot", "PostgreSQL"],
  repoUrl: "https://github.com/littlerichard01/AquaMonitor",
  description:
    "Plataforma de monitoramento de aquários desenvolvida para auxiliar aquaristas a acompanhar e gerenciar as condições de seus aquários, podendo conferir a temperatura para a saúde dos peixes e plantas aquáticas. O objetivo é fornecer informações em tempo real, permitindo que os usuários adotem práticas mais eficazes de manutenção e preservação do ambiente aquático.",
  contribuition: "Atuei na prototipação, desenvolvimento backend e frontend em Kotlin, implementando interfaces de usuário. Também contribuí com ajustes de responsividade, navegação e organização dos elementos das páginas, buscando tornar a experiência mais intuitiva."
  };

const imagens = [
  {
    src: imagemInicio,
    legenda: "Página 'Meus Peixes' do AquaMonitor",
  },
  {
    src: imagemModulo,
    legenda: "Dashboard do AquaMonitor",
  },
  {
    src: imagemGrafico,
    legenda: "Página de 'Meus Aquários' do AquaMonitor (Mobile)",
  },
];

export default function AquaMonitor() {
  const [indice, setIndice] = useState(0);

  function anterior() {
    setIndice((atual) => (
      atual - 1 + imagens.length
    ) % imagens.length);
  }

  function proxima() {
    setIndice((atual) => (atual + 1) % imagens.length);
  }

  return (
    <main className="pagina-projeto">
      <Cabecalho />
      <Section title={featuredProject.title}>
        <Card
          title="Sobre o projeto"
          footer={
            <Button href={featuredProject.repoUrl}>
              Ver código no GitHub
            </Button>
          }
        >
          <div className="chip-row">
            {featuredProject.stack.map((tech) => (
              <Badge key={tech} variant="pink">
                {tech}
              </Badge>
            ))}
          </div>

          <p>
            <b>Descrição:</b> {featuredProject.description}
          </p>
          <p className="projeto-contribuicao">
            <b>
              Minha Contribuição:</b> {featuredProject.contribuition}
          </p>
        </Card>
      </Section>

      <Section title="O projeto em funcionamento">
        <div
          className="project-carousel"
          role="region"
          aria-label="Imagens do AquaMonitor"
          aria-roledescription="carrossel"
        >
          <div className="carousel-stage">
            <button
              type="button"
              className="carousel-arrow carousel-arrow-left"
              onClick={anterior}
              aria-label="Imagem anterior"
            >
              ❮
            </button>

            <div className="carousel-image-link">
              <img
                src={imagens[indice].src}
                alt={imagens[indice].legenda}
                className="carousel-image"
              />
            </div>

            <button
              type="button"
              className="carousel-arrow carousel-arrow-right"
              onClick={proxima}
              aria-label="Próxima imagem"
            >
              ❯
            </button>
          </div>

          <div className="carousel-caption" aria-live="polite">
            <p>{imagens[indice].legenda}</p>
            <span>
              {indice + 1} / {imagens.length}
            </span>
          </div>
        </div>
      </Section>
      <footer className="page-footer">Hospedado via GitHub Pages · © 2026 Viviane Rezende</footer>
    </main>
  );
}