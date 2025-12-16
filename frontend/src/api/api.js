export async function listar_imagens() {
    const res = await fetch("http://localhost:5000/api/imagens/");
    return await res.json();
  }
  
  export async function enviarFormulario(form) {
    const res = await fetch("http://localhost:5000/api/formulario/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    return await res.json();
  }