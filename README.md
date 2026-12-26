# Curso de inglês do Paulo

Curso de inglês americano do básico ao A2, para quem fala português do Brasil. Site estático, sem servidor, sem cadastro e sem chave de API.

## O que já funciona

- Início com uma sugestão por dia, calendário e plano de 24 aulas (aulas 1 a 18 prontas)
- Diagnóstico, plano de 90 dias e testes a cada 14 dias
- Cartas com revisão espaçada: o que se erra volta para treinar
- 100 palavras, 50 expressões com plano de 14 dias e 25 verbos em três tempos
- Treino de ouvido em 5 níveis e shadowing com 10 frases
- Fala sem bloqueio: 40 estímulos com contador de 5 segundos, ditos de duas formas
- Falar e corrigir: microfone em inglês e correção de gramática
- Pronúncia: os 10 sons mais difíceis para brasileiros e uma rotina de 10 minutos
- Pensar em inglês: desenhos, ações, perguntas e narração interna
- Imersão na rotina, com fontes gratuitas conferidas
- Diálogos guiados

## Onde fica o progresso

No navegador de cada pessoa. O progresso não é enviado para nenhum servidor.

Em **Falar e corrigir**, o navegador transforma a voz em texto pelo serviço dele (Google no Chrome, Apple no Safari), e o texto vai para o corretor [LanguageTool](https://languagetool.org), só quando a pessoa pede.

Em **Progresso**, "Copiar meu código" gera uma cópia que pode ser restaurada em outro aparelho.

## Rodar no computador

```
python3 -m http.server -d site 8000
```

Depois, abra http://localhost:8000.

## Arquivos

- `site/aulas/plano.js`: as 24 aulas; `aula-01.js` em diante: o conteúdo de cada uma
- `site/dados/`: testes, diálogos, vocabulário, verbos, ouvido, fala, pronúncia, desenhos e imersão
- `site/app.js`: telas e funcionamento
- `site/estilo.css` e `site/arte.js`: visual e ilustrações

O mesmo código também roda como artefato no Claude, onde há uma conversa ao vivo com a professora. Fora de lá, essa parte some e ficam os diálogos guiados.
