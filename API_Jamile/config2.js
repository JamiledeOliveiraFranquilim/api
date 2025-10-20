 function gerarConselho() {
fetch('https://api.adviceslip.com/advice', { cache: 'no-store' })
  .then(response => {
    if (!response.ok) {
      throw new Error("Erro na resposta da API");
    }
    return response.json();
  })
  .then(data => {
    console.log("Conselho recebido:", data);

    document.getElementById("resultado").innerText = `"${data.slip.advice}"`;
  })
  .catch(error => {
    console.error("Erro ao buscar conselho:", error);

    document.getElementById("resultado").innerText =
      "Algo deu errado ao buscar o conselho.";
  });
 }