async function buscarTempo() {
  const cidade = document.getElementById("cidade").value.trim();
  const resultado = document.getElementById("resultado");

  const apiKey = "b5a0be3a6b35d382aec7c4bd3161c8f5";

  if (cidade === "") {
    resultado.innerHTML = "Digite uma cidade 😅";
    return;
  }

  resultado.innerHTML = "Carregando... ⏳";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    // ERRO DA API (chave não ativada ou inválida)
    if (dados.cod === 401) {
      resultado.innerHTML = "⚠️ API ainda não ativada. Aguarde alguns minutos.";
      return;
    }

    // CIDADE NÃO ENCONTRADA
    if (dados.cod === "404" || dados.cod === 404) {
      resultado.innerHTML = "Cidade não encontrada 😢";
      return;
    }

    // SUCESSO
    resultado.innerHTML = `
      <div class="card">
        <h2>${dados.name}</h2>
        <p>🌡️ Temperatura: ${dados.main.temp}°C</p>
        <p>☁️ Clima: ${dados.weather[0].description}</p>
        <p>💧 Umidade: ${dados.main.humidity}%</p>
      </div>
    `;

  } catch (erro) {
    resultado.innerHTML = `
      ❌ Erro ao buscar dados<br><br>
      👉 Faça isso:<br>
      1. Espere a API ativar (até 1h)<br>
      2. Não abra o arquivo direto<br>
      3. Use Live Server
    `;
    console.error(erro);
  }
}