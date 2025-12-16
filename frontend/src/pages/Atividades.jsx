export default function Atividades() {
  return (
    <main className="atividades" id="atividades">
      <h2>ATIVIDADES</h2>

      <center>
        <p className="descricao-atividades">
          No mês de novembro, tivemos um mês repleto de aprendizagens e brincadeiras.<br />
          Cada criança aprende de um jeito único!<br /><br />
          Aqui estão alguns registros das atividades realizadas durante esse mês.
        </p>
      </center>

      <div className="atividades-galeria">

        <div className="atividade-item">
          <img src="/img/origami.jpg" alt="Atividade 1" />
          <p>Momento com as crianças aprendendo a arte da dobradura!</p>
        </div>

        <div className="atividade-item">
          <img src="/img/musica.jpg" alt="Atividade 2" />
          <p>Atividade com instrumento musical!</p>
        </div>

        <div className="atividade-item">
          <img src="/img/brincadeira.jpg" alt="Atividade 3" />
          <p>Momento de brincadeiras</p>
        </div>

      </div>
    </main>
  );
}
