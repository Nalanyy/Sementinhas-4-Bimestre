import Carrossel from "../components/Carrossel";

export default function Home() {
  return (
    <main>
      <section id="home">
        <div className="banner-topo"></div>
      </section>

      <section id="proposito">
        <div className="proposito-container">
          <div className="proposito-esquerda">
            <div className="circulo lado">
              <img src="/img/img2.webp" alt="Criança aprendendo" />
            </div>
            <div className="circulo meio">
              <img src="/img/img1.jpg" alt="Criança plantando" />
            </div>
            <div className="circulo lado">
              <img src="/img/img3.webp" alt="Criança brincando" />
            </div>
          </div>

          <div className="proposito-direita">
            <h2 id='proposito_'>PROPÓSITO</h2>
            <p>
              Desconecte da tela, reconecte com o mundo. Alfabetização e sustentabilidade
              para crianças aprenderem brincando! 
            </p>
          </div>
        </div>
      </section>

      <section className="galeria-section">
        <Carrossel />
      </section>
    </main>
  );
}
