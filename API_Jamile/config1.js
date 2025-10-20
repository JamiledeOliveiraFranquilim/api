 
 async function buscarTempo() { // Função para buscar a previsão do tempo
        const cidade = document.getElementById("cidadeInput").value; //Obtem o valor do input da cidade
        const apiKey = "b64d3cc774d963f9cfa28201c73abc65"; //função do valor da chave da API
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=b64d3cc774d963f9cfa28201c73abc65&units=metric&lang=pt_br`;
//Url da API com a cidade, chave, unidades e idioma

        try {
            const response = await fetch(url); // Faz a requisição para a API
            const data = await response.json(); // Converte a resposta para JSON
            console.log(data); //Vai pegar os dados da API

            if (data.cod === 200) { // Verifica se a cidade foi encontrada 
                document.getElementById("cidade").innerText = data.name + " - " + data.sys.country; // Exibe o nome da cidade e o país
                document.getElementById("temperatura").innerText = data.main.temp + " °C"; //exibe a temperatura em tempo real

                const agora = new Date(); //Vai pegar a data e hora atual
                document.getElementById("data").innerText = agora.toLocaleDateString();
                document.getElementById("hora").innerText = agora.toLocaleTimeString();
                document.getElementById("minuto").innerText = agora.getMinutes();

            } else {
                document.getElementById("cidade").innerText = "Cidade não encontrada."; //Se não for encontrada a cidade, vai aparecer a mensagem
            }
        } catch (error) {
            console.error("Erro:", error); //Ela vai corrigir os erros que não são previstos
        }
    }
