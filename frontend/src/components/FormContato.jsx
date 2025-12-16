import { useState, useEffect } from "react";

export default function FormContato() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });

  const [flash, setFlash] = useState(null); 
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErros({ ...erros, [e.target.name]: "" }); // limpa erro ao digitar
  };

  // validação dos campos
  const validar = () => {
    let temp = {};

    if (form.nome.trim().length < 3)
      temp.nome = "O nome deve ter pelo menos 3 caracteres.";

    const regraEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regraEmail.test(form.email))
      temp.email = "Digite um e-mail válido.";

    if (form.telefone.trim().length < 8)
      temp.telefone = "Digite um telefone válido (mín. 8 dígitos).";

    if (form.mensagem.trim().length < 6)
      temp.mensagem = "A mensagem deve ter pelo menos 6 caracteres.";

    setErros(temp);

    // Retorna true se não houver erros
    return Object.keys(temp).length === 0;
  };

  const enviarFormulario = async (e) => {
    e.preventDefault();
    setEnviando(true);

    // Se houver erro - flash de correção
    if (!validar()) {
      setFlash({
        tipo: "erro",
        mensagem: "Corrija os campos destacados!",
      });
      setEnviando(false);
      return;
    }

    // Envia para o backend
    try {
      const resposta = await fetch("http://localhost:5000/api/formulario/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await resposta.json();

      if (data.status === "sucesso") {
        setFlash({ tipo: "sucesso", mensagem: data.mensagem });
        setForm({ nome: "", email: "", telefone: "", mensagem: "" });
        setErros({});
      } else {
        setFlash({ tipo: "erro", mensagem: data.mensagem });
      }
    } catch (erro) {
      setFlash({ tipo: "erro", mensagem: "Erro no envio do formulário." });
    }

    setEnviando(false);
  };

  // Flash desaparece sozinho
  useEffect(() => {
    if (flash) {
      const timer = setTimeout(() => setFlash(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [flash]);

  return (
    <>
   
      <style>{`
        .form-contato {
          width: 100%;
          max-width: 420px;
          margin: 20px auto;
          padding: 25px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .form-contato input,
        .form-contato textarea {
          width: 100%;
          padding: 12px 14px;
          font-size: 15px;
          border-radius: 8px;
          border: 1px solid #ccc;
          transition: all 0.2s ease;
        }

        .form-contato input:focus,
        .form-contato textarea:focus {
          border-color: #526b5c;
          box-shadow: 0 0 5px rgba(82,107,92,0.5);
          outline: none;
        }

        .input-error {
          border-color: #d9534f !important;
          box-shadow: 0 0 5px rgba(217,83,79,0.35) !important;
        }

        .error-message {
          color: #d9534f;
          font-size: 13px;
        }

        .form-contato textarea {
          height: 110px;
          resize: none;
        }

        .form-contato button {
          padding: 12px;
          font-size: 16px;
          border: none;
          border-radius: 8px;
          background-color: #3e48ffbd;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.2s ease;
        }

        .form-contato button:hover {
          background-color:  #535bf2;
          transform: scale(1.02);
        }

        .form-contato button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .flash-msg {
          max-width: 420px;
          margin: 10px auto;
          padding: 14px;
          border-radius: 8px;
          color: #fff;
          font-weight: 600;
          text-align: center;
          animation: fadeIn 0.3s ease;
        }

        .flash-msg.sucesso { background: #4caf50; }
        .flash-msg.erro { background: #d9534f; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>


      {flash && (
        <div className={`flash-msg ${flash.tipo}`}>
          {flash.mensagem}
        </div>
      )}

      <form className="form-contato" onSubmit={enviarFormulario}>
        <div className="form-field">
          <input
            type="text"
            name="nome"
            placeholder="Seu nome"
            value={form.nome}
            onChange={handleChange}
            className={erros.nome ? "input-error" : ""}
          />
          {erros.nome && <span className="error-message">{erros.nome}</span>}
        </div>

        <div className="form-field">
          <input
            type="email"
            name="email"
            placeholder="Seu email"
            value={form.email}
            onChange={handleChange}
            className={erros.email ? "input-error" : ""}
          />
          {erros.email && <span className="error-message">{erros.email}</span>}
        </div>

        <div className="form-field">
          <input
            type="text"
            name="telefone"
            placeholder="Seu telefone"
            value={form.telefone}
            onChange={handleChange}
            className={erros.telefone ? "input-error" : ""}
          />
          {erros.telefone && <span className="error-message">{erros.telefone}</span>}
        </div>

        <div className="form-field">
          <textarea
            name="mensagem"
            placeholder="Sua mensagem"
            value={form.mensagem}
            onChange={handleChange}
            className={erros.mensagem ? "input-error" : ""}
          />
          {erros.mensagem && <span className="error-message">{erros.mensagem}</span>}
        </div>

        <button type="submit" disabled={enviando}>
          {enviando ? "Enviando..." : "Enviar"}
        </button>
      </form>
    </>
  );
}
