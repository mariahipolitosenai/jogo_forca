const nomes = [
    "CADERNO",
    "TESOURA",
    "CELULAR",
    "MOCHILA",
    "CANETA",
    "ABAJUR",
    "GARRAFA",
    "TECLADO",
    "CADEIRA",
    "ESPELHO",
    "COMPUTADOR",
    "VENTILADOR",
    "TRAVESSEIRO",
    "PANELA",
    "MICROFONE"
];

  // VARIAVEIS DO JOGO

        let nomeEscolhido;
        let vidas;
        let letrasEscolhidas = [];
        let jogoAtivo = true;


        // PARTES DO BONEQUINHO

        const partes = document.querySelectorAll(".parte");


        // ESCOLHER NOME ALEATORIO

        function iniciarJogo() {

            const indice = Math.floor(
                Math.random() * nomes.length
            );

            nomeEscolhido = nomes[indice];

            vidas = 6;
            letrasEscolhidas = [];
            jogoAtivo = true;

            partes.forEach(parte => {
                parte.style.display = "none";
            });

            document.getElementById("mensagem").textContent = "";

            atualizarVidas();
            mostrarPalavra();
            criarBotoes();

        }


        // MOSTRAR CORACOES

        function atualizarVidas() {

            document.getElementById("vidas").textContent =
                "❤️ ".repeat(vidas) +
                "🖤 ".repeat(6 - vidas);

        }


        // MOSTRAR LETRAS DA PALAVRA

        function mostrarPalavra() {

            let exibicao = "";

            for (let letra of nomeEscolhido) {

                if (letrasEscolhidas.includes(letra)) {
                    exibicao += letra;
                } else {
                    exibicao += "_";
                }

                exibicao += " ";

            }

            document.getElementById("palavra").textContent =
                exibicao;

        }


        // CRIAR BOTOES DAS LETRAS

        function criarBotoes() {

            const areaLetras = document.getElementById("letras");

            areaLetras.innerHTML = "";

            const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

            for (let letra of alfabeto) {

                const botao = document.createElement("button");

                botao.textContent = letra;

                botao.onclick = function() {
                    verificarLetra(letra, botao);
                };

                areaLetras.appendChild(botao);

            }

        }


        // VERIFICAR SE A LETRA ESTA CORRETA

        function verificarLetra(letra, botao) {

            if (!jogoAtivo) return;

            botao.disabled = true;

            letrasEscolhidas.push(letra);

            if (nomeEscolhido.includes(letra)) {

                mostrarPalavra();

                verificarVitoria();

            } else {

                vidas--;

                atualizarVidas();

                mostrarBonequinho();

                verificarDerrota();

            }

        }


        // DESENHAR O BONEQUINHO A CADA ERRO

        function mostrarBonequinho() {

            const erros = 6 - vidas;

            if (erros > 0) {
                partes[erros - 1].style.display = "block";
            }

        }


        // VERIFICAR VITORIA

        function verificarVitoria() {

            const acertouTudo = [...nomeEscolhido].every(
                letra => letrasEscolhidas.includes(letra)
            );

            if (acertouTudo) {

                jogoAtivo = false;

                document.getElementById("mensagem").textContent =
                    "🎉 PARABÉNS! VOCÊ VENCEU!";

            }

        }


        // VERIFICAR DERROTA

        function verificarDerrota() {

            if (vidas === 0) {

                jogoAtivo = false;

                document.getElementById("mensagem").textContent =
                    "😢 VOCÊ PERDEU! O nome era " + nomeEscolhido;

                mostrarPalavra();

            }

        }


        // INICIAR O JOGO

        iniciarJogo();
