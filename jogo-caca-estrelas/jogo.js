// =============================================
// Caça-Estrelas: jogo simples em JavaScript
// Fluxo: tecla apertada → evento → estado muda → tela redesenhada
// =============================================

// ---------- CONFIGURAÇÕES (mude aqui e veja o que acontece!) ----------
const VELOCIDADE_CESTA = 6;     // quantos pixels a cesta anda por quadro
const VELOCIDADE_QUEDA = 2.5;   // velocidade inicial dos objetos caindo
const PONTOS_POR_ESTRELA = 10;  // pontos ganhos ao pegar uma estrela
const CHANCE_BOMBA = 0.25;      // 25% dos objetos são bombas
const VIDAS_INICIAIS = 3;
const TEMPO_DE_JOGO = 60;       // segundos

// ---------- PREPARAÇÃO DO CANVAS ----------
const canvas = document.getElementById("jogo");
const ctx = canvas.getContext("2d");

// ---------- ESTADO DO JOGO ----------
// Tudo que pode mudar durante a partida fica guardado aqui.
let estado;

function novoJogo() {
  estado = {
    cesta: { x: canvas.width / 2 - 40, y: canvas.height - 40, largura: 80, altura: 20 },
    objetos: [],
    pontos: 0,
    vidas: VIDAS_INICIAIS,
    tempoRestante: TEMPO_DE_JOGO,
    fimDeJogo: false,
    motivoFim: ""
  };
}

// ---------- ENTRADA DO USUÁRIO (eventos de teclado) ----------
const teclas = { esquerda: false, direita: false };

document.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowLeft") teclas.esquerda = true;
  if (evento.key === "ArrowRight") teclas.direita = true;
  if (evento.key === "Enter" && estado.fimDeJogo) novoJogo();
});

document.addEventListener("keyup", (evento) => {
  if (evento.key === "ArrowLeft") teclas.esquerda = false;
  if (evento.key === "ArrowRight") teclas.direita = false;
});

// ---------- CRIAR OBJETOS QUE CAEM ----------
function criarObjeto() {
  const ehBomba = Math.random() < CHANCE_BOMBA;
  estado.objetos.push({
    x: Math.random() * (canvas.width - 30) + 15,
    y: -20,
    raio: 14,
    tipo: ehBomba ? "bomba" : "estrela",
    // fica mais rápido conforme o tempo passa
    velocidade: VELOCIDADE_QUEDA + (TEMPO_DE_JOGO - estado.tempoRestante) * 0.05
  });
}

// ---------- COLISÃO: o objeto encostou na cesta? ----------
function encostouNaCesta(obj) {
  const c = estado.cesta;
  return (
    obj.y + obj.raio >= c.y &&
    obj.y - obj.raio <= c.y + c.altura &&
    obj.x >= c.x &&
    obj.x <= c.x + c.largura
  );
}

// ---------- ATUALIZAR (muda o estado a cada quadro) ----------
function atualizar() {
  if (estado.fimDeJogo) return;

  // 1) mover a cesta conforme as teclas
  if (teclas.esquerda) estado.cesta.x -= VELOCIDADE_CESTA;
  if (teclas.direita) estado.cesta.x += VELOCIDADE_CESTA;
  // não deixar sair da tela
  estado.cesta.x = Math.max(0, Math.min(canvas.width - estado.cesta.largura, estado.cesta.x));

  // 2) mover os objetos e verificar o que aconteceu com cada um
  for (const obj of estado.objetos) {
    obj.y += obj.velocidade;

    if (encostouNaCesta(obj)) {
      if (obj.tipo === "estrela") {
        estado.pontos += PONTOS_POR_ESTRELA;
      } else {
        estado.vidas -= 1;
      }
      obj.remover = true;
    } else if (obj.y > canvas.height + 20) {
      obj.remover = true; // saiu da tela sem ser pego
    }
  }
  estado.objetos = estado.objetos.filter((obj) => !obj.remover);

  // 3) condições de fim de jogo
  if (estado.vidas <= 0) {
    estado.fimDeJogo = true;
    estado.motivoFim = "Suas vidas acabaram!";
  } else if (estado.tempoRestante <= 0) {
    estado.fimDeJogo = true;
    estado.motivoFim = "O tempo acabou!";
  }
}

// ---------- DESENHAR (mostra o estado na tela) ----------
function desenharEstrela(x, y, raio) {
  ctx.fillStyle = "#ffd84d";
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angulo = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? raio : raio / 2.2;
    ctx.lineTo(x + Math.cos(angulo) * r, y + Math.sin(angulo) * r);
  }
  ctx.closePath();
  ctx.fill();
}

function desenharBomba(x, y, raio) {
  ctx.fillStyle = "#222";
  ctx.beginPath();
  ctx.arc(x, y, raio, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff5a3c";
  ctx.fillRect(x - 2, y - raio - 6, 4, 6); // pavio
}

function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // cesta
  const c = estado.cesta;
  ctx.fillStyle = "#4dd2ff";
  ctx.fillRect(c.x, c.y, c.largura, c.altura);

  // objetos
  for (const obj of estado.objetos) {
    if (obj.tipo === "estrela") desenharEstrela(obj.x, obj.y, obj.raio);
    else desenharBomba(obj.x, obj.y, obj.raio);
  }

  // placar
  ctx.fillStyle = "#fff";
  ctx.font = "18px Arial";
  ctx.textAlign = "left";
  ctx.fillText(`Pontos: ${estado.pontos}`, 12, 26);
  ctx.fillText(`Vidas: ${"❤️".repeat(estado.vidas)}`, 12, 50);
  ctx.textAlign = "right";
  ctx.fillText(`Tempo: ${Math.ceil(estado.tempoRestante)}s`, canvas.width - 12, 26);

  // tela final
  if (estado.fimDeJogo) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "32px Arial";
    ctx.fillText("Fim de jogo", canvas.width / 2, canvas.height / 2 - 40);
    ctx.font = "20px Arial";
    ctx.fillText(estado.motivoFim, canvas.width / 2, canvas.height / 2);
    ctx.fillText(`Pontuação final: ${estado.pontos}`, canvas.width / 2, canvas.height / 2 + 32);
    ctx.font = "16px Arial";
    ctx.fillText("Aperte ENTER para jogar de novo", canvas.width / 2, canvas.height / 2 + 72);
  }
}

// ---------- LAÇO PRINCIPAL ----------
let ultimoTempo = performance.now();
let acumuladorObjetos = 0;

function loop(agora) {
  const delta = (agora - ultimoTempo) / 1000; // segundos desde o último quadro
  ultimoTempo = agora;

  if (!estado.fimDeJogo) {
    estado.tempoRestante -= delta;
    acumuladorObjetos += delta;
    if (acumuladorObjetos > 0.8) { // um objeto novo a cada 0,8 s
      criarObjeto();
      acumuladorObjetos = 0;
    }
  }

  atualizar();
  desenhar();
  requestAnimationFrame(loop);
}

novoJogo();
requestAnimationFrame(loop);
