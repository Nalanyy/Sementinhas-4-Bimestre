import { useState, useEffect } from "react";

export default function Carrossel({ imagensExternas = [], pegarDoBackend = true }) {
  const [imagens, setImagens] = useState([]);
  const [indice, setIndice] = useState(0);
  const [qtdVisivel, setQtdVisivel] = useState(3);
  const [carregando, setCarregando] = useState(true);

  // Carrega imagens
  useEffect(() => {
    const carregarImagens = async () => {
      let todasImagens = [...imagensExternas];

      if (pegarDoBackend) {
        try {
          const res = await fetch("http://localhost:5000/api/imagens/");
          const data = await res.json();
          if (data.imagens) todasImagens = [...todasImagens, ...data.imagens];
        } catch (err) {
          console.error("Erro ao buscar imagens do backend:", err);
        }
      }

      // Pré-carrega todas as imagens
      await Promise.all(
        todasImagens.map(
          (src) =>
            new Promise((resolve) => {
              const img = new Image();
              img.src = src;
              img.onload = resolve;
              img.onerror = resolve;
            })
        )
      );

      setImagens(todasImagens);
      setCarregando(false);
    };

    carregarImagens();
  }, [imagensExternas, pegarDoBackend]);

  // Responsivo
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) setQtdVisivel(1);
      else if (window.innerWidth < 900) setQtdVisivel(2);
      else setQtdVisivel(3);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (!imagens.length) return;
    const timer = setInterval(() => {
      setIndice((prev) => (prev + qtdVisivel >= imagens.length ? 0 : prev + qtdVisivel));
    }, 4000);
    return () => clearInterval(timer);
  }, [indice, imagens, qtdVisivel]);

  const proximo = () =>
    setIndice((prev) => (prev + qtdVisivel >= imagens.length ? 0 : prev + qtdVisivel));
  const anterior = () =>
    setIndice((prev) => (prev - qtdVisivel < 0 ? imagens.length - qtdVisivel : prev - qtdVisivel));

  const visiveis = imagens.slice(indice, indice + qtdVisivel);
  while (visiveis.length < qtdVisivel && imagens.length > 0) {
    visiveis.push(imagens[visiveis.length % imagens.length]);
  }

  return (
    <>
      <style>{`
        .carrossel-container {
          display: flex;
          align-items: center;
          gap: 10px;
          max-width: 1000px;
          margin: 20px auto;
          position: relative;
        }

        .carrossel-fotos {
          display: flex;
          overflow: hidden;
          flex: 1;
          gap: 10px;
        }

        .carrossel-fotos img {
          width: calc((100% - ${10 * (qtdVisivel - 1)}px) / ${qtdVisivel});
          height: 200px;
          object-fit: cover;
          border-radius: 10px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .carrossel-fotos img:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.3);
        }

        .btn-carrossel {
          background-color: #526b5c;
          color: white;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .btn-carrossel:hover { background-color: #3e5548; }

        /* Skeleton loading */
        .carrossel-skeleton {
          width: calc((100% - ${10 * (qtdVisivel - 1)}px) / ${qtdVisivel});
          height: 200px;
          border-radius: 10px;
          background: linear-gradient(90deg, #eee 25%, #ddd 50%, #eee 75%);
          background-size: 200% 100%;
          animation: loading 1.5s infinite;
        }

        @keyframes loading {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        @media (max-width: 600px) { 
          .carrossel-fotos img, .carrossel-skeleton { height: 150px; } 
        }
      `}</style>

      <div className="carrossel-container">
        <button className="btn-carrossel" onClick={anterior}>{"<"}</button>
        <div className="carrossel-fotos">
          {carregando
            ? [...Array(qtdVisivel)].map((_, i) => <div key={i} className="carrossel-skeleton"></div>)
            : visiveis.map((img, i) => <img key={i} src={img} alt={`Imagem ${i}`} />)}
        </div>
        <button className="btn-carrossel" onClick={proximo}>{">"}</button>
      </div>
    </>
  );
}
