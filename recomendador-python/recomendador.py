"""
Recomendador de Projetos: qual projeto de programação combina com você?

O usuário responde perguntas → cada resposta soma pontos (pesos)
para alguns projetos → o projeto com mais pontos é recomendado.
"""

# ---------- DADOS: projetos possíveis ----------
PROJETOS = {
    "jogo": "Criar um jogo de plataforma no navegador (JavaScript + canvas)",
    "site": "Montar um site pessoal com HTML, CSS e JavaScript",
    "bot": "Fazer um chatbot que responde perguntas (Python)",
    "dados": "Analisar dados e gerar gráficos de um tema que você curte (Python)",
}

# ---------- PERGUNTAS E PESOS ----------
# Cada opção diz quantos pontos dá para cada projeto.
# Mude os pesos e veja a recomendação mudar!
PERGUNTAS = [
    {
        "texto": "O que você mais gosta de fazer no tempo livre?",
        "opcoes": {
            "1": ("Jogar videogame", {"jogo": 3, "dados": 1}),
            "2": ("Desenhar ou editar vídeos", {"site": 3, "jogo": 1}),
            "3": ("Conversar com amigos nas redes", {"bot": 3, "site": 1}),
            "4": ("Ver estatísticas de futebol ou de jogos", {"dados": 3, "bot": 1}),
        },
    },
    {
        "texto": "Qual dessas frases combina mais com você?",
        "opcoes": {
            "1": ("Quero ver as coisas se mexendo na tela", {"jogo": 3}),
            "2": ("Quero que fique bonito", {"site": 3}),
            "3": ("Quero que responda sozinho", {"bot": 3}),
            "4": ("Quero descobrir padrões e curiosidades", {"dados": 3}),
        },
    },
    {
        "texto": "Quanto tempo você quer gastar no projeto?",
        "opcoes": {
            "1": ("Uma tarde", {"site": 2, "bot": 1}),
            "2": ("Um fim de semana", {"jogo": 2, "dados": 1}),
            "3": ("Várias semanas", {"jogo": 1, "bot": 2, "dados": 2}),
        },
    },
    {
        "texto": "Você prefere trabalhar com:",
        "opcoes": {
            "1": ("Imagens e cores", {"site": 2, "jogo": 2}),
            "2": ("Textos e conversas", {"bot": 3}),
            "3": ("Números e tabelas", {"dados": 3}),
        },
    },
]


def perguntar(pergunta):
    """Mostra uma pergunta e só aceita uma opção válida."""
    print("\n" + pergunta["texto"])
    for chave, (texto, _) in pergunta["opcoes"].items():
        print(f"  {chave}) {texto}")

    while True:
        resposta = input("Sua escolha: ").strip()
        if resposta in pergunta["opcoes"]:
            return pergunta["opcoes"][resposta][1]  # devolve os pesos
        print("Opção inválida, tente de novo.")


def recomendar():
    # ESTADO: placar de pontos de cada projeto
    placar = {projeto: 0 for projeto in PROJETOS}

    print("=== Recomendador de Projetos de Programação ===")
    nome = input("Qual é o seu nome? ").strip() or "aluno(a)"

    for pergunta in PERGUNTAS:
        pesos = perguntar(pergunta)
        for projeto, pontos in pesos.items():
            placar[projeto] += pontos

    # RESULTADO: ordenar do maior para o menor
    ranking = sorted(placar.items(), key=lambda item: item[1], reverse=True)
    vencedor, pontos_vencedor = ranking[0]

    print(f"\n{nome}, sua recomendação é:")
    print(f"  👉 {PROJETOS[vencedor]} ({pontos_vencedor} pontos)")

    print("\nPlacar completo:")
    total = sum(placar.values())
    for projeto, pontos in ranking:
        porcentagem = pontos / total * 100 if total else 0
        barra = "█" * pontos
        print(f"  {projeto:<6} {barra} {pontos} ({porcentagem:.0f}%)")

    return vencedor


if __name__ == "__main__":
    while True:
        recomendar()
        de_novo = input("\nQuer responder de novo? (s/n) ").strip().lower()
        if de_novo != "s":
            print("Até a próxima!")
            break
