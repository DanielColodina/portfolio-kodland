# Portfólio: Daniel Colodina

Dois projetos pequenos para mostrar lógica de programação em JavaScript e em Python.

## 1. ⭐ Caça-Estrelas (JavaScript): `jogo-caca-estrelas/`

🎮 **Jogar online:** https://danielcolodina.github.io/portfolio-kodland/jogo-caca-estrelas/

Jogo no navegador: o jogador move a cesta com ← e → para pegar estrelas e fugir das bombas.

- **Entrada do usuário:** teclas ← e → (e ENTER para recomeçar)
- **Estado:** pontos, vidas, cronômetro de 60 s e objetos na tela
- **Final:** o jogo acaba quando as vidas ou o tempo terminam e mostra a pontuação final
- **Lógica usada:** eventos de teclado, laço do jogo (`requestAnimationFrame`), condicionais de colisão, arrays de objetos e dificuldade que aumenta com o tempo

**Como rodar:** abra `index.html` no navegador.

**Para experimentar:** mude as constantes no topo do `jogo.js` (`VELOCIDADE_CESTA`, `PONTOS_POR_ESTRELA`, `CHANCE_BOMBA`…) e veja o jogo mudar.

## 2. 🧭 Recomendador de Projetos (Python): `recomendador-python/`

Sistema de recomendação no terminal: o usuário responde 4 perguntas e o programa indica o projeto de programação que mais combina com ele.

- **Entrada do usuário:** respostas às perguntas, com validação de opção inválida
- **Estado:** placar de pontos de cada projeto
- **Resultado:** projeto recomendado, ranking completo com porcentagens e barras
- **Lógica usada:** dicionários de pesos, laços, funções, ordenação (`sorted` com `lambda`)

**Como rodar:** `python recomendador-python/recomendador.py`

**Para experimentar:** mude os pesos em `PERGUNTAS` e veja a recomendação mudar.

## Uso de IA

Os dois projetos foram feitos com ajuda de IA (Claude), que gerou a primeira versão do código.

**O que eu revisei, mudei ou corrigi:**
- <!-- PREENCHA com o que você realmente mudou. Ex.: "mudei a dificuldade para aumentar com o tempo", "adicionei a tela de fim de jogo", "criei as perguntas e os pesos do recomendador", "adicionei validação de resposta inválida" -->
