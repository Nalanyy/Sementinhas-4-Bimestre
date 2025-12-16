import Carrossel from "../components/Carrossel";

export default function Galeria() {
  const imagensGaleria = [
    "/img/img1.jpg",
    "/img/bebe_brincando.webp",
    "/img/bolha de sabao.jpg",
    "/img/brincadeiras.png",
    "/img/bebe com a mae.jpeg",
  ];

  return (
    <main className="galeria-section">
      <h2 className="titulo-galeria">
        NOSSA<br />GALERIA
      </h2>

      <p className="texto-galeria">
        Acompanhe abaixo os registros de cada momento feliz,
        com sorrisos e muita diversão!
      </p>


      <Carrossel imagensExternas={imagensGaleria} pegarDoBackend={false} />
    </main>
  );
}
