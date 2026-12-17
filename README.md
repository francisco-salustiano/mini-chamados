# Mini Chamados - projeto de estudo em QA

Sistema simples de chamados com 4 telas (HTML, CSS e JavaScript), criado com ajuda de IA para praticar testes manuais. Ele contém bugs propositais. Os dados são fictícios.

## Como executar
Baixe os arquivos na mesma pasta e abra `index.html` no navegador.

Usuário de teste: `qa@teste.com` / `Teste123`

## Documentos
- [Requisitos](REQUISITOS.md)
- [Casos de teste e bugs](CASOS_DE_TESTE.md)

## Resultado dos testes

Executei **25 casos de teste** manuais, cobrindo os 15 requisitos (RF01 a RF15): **19 passaram e 6 falharam**. Cada falha virou um bug registrado com passos para reproduzir, resultado esperado, resultado obtido, severidade e prioridade.

| Bug | Problema | Requisito | Severidade |
|-----|----------|-----------|------------|
| BUG01 | Título só com espaços é aceito | RF08 | Média |
| BUG02 | Título com 51 caracteres é aceito | RF08 | Baixa |
| BUG03 | Senha não diferencia maiúsculas e minúsculas | RF02, RF03 | Alta |
| BUG04 | Filtro sem resultados não mostra mensagem | RF06 | Baixa |
| BUG05 | "Cancelar" não descarta os dados digitados | RF12 | Média |
| BUG06 | Status pula de Aberto direto para Resolvido | RF14 | Média |

Detalhes em [CASOS_DE_TESTE.md](CASOS_DE_TESTE.md).

## O que aprendi

- Testei os requisitos **um por um**, com casos positivos (o que deve funcionar) e negativos (o que deve ser recusado).
- Usei **valor limite** para os campos com tamanho mínimo e máximo, testando os números das bordas, como 4, 5, 50 e 51 caracteres.
- Usei **transição de estados** para testar todas as mudanças de status possíveis.
- Aprendi a escrever bugs que outra pessoa consegue reproduzir, com dados exatos, nome dos botões e o requisito violado.
- Aprendi a diferença entre **severidade** (tamanho do estrago) e **prioridade** (urgência da correção).
- Percebi que preparar os dados de teste importa: sem um status sem chamados, o BUG04 nunca apareceria.

## Sobre o projeto

O sistema foi criado com ajuda de IA, com bugs propositais, para eu praticar. Os testes, a execução e os relatos de bug são meus. Meu background é em atendimento ao cliente e lógica de programação, e estou migrando para QA.

## Próximos passos

Praticar reteste e regressão em uma versão corrigida do sistema e estudar automação de testes.