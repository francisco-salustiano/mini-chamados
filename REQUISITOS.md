# Requisitos - Mini Chamados

## Tela 1: Login
- **RF01** E-mail e senha são obrigatórios.
- **RF02** Só entra o usuário `qa@teste.com` com a senha `Teste123`. A senha diferencia maiúsculas de minúsculas.
- **RF03** Com dados errados, exibir "E-mail ou senha inválidos".

## Tela 2: Lista de chamados
- **RF04** Exibir número, título, prioridade e status, do mais novo para o mais antigo.
- **RF05** O filtro mostra apenas os chamados do status escolhido.
- **RF06** Quando não houver chamado para exibir, mostrar "Nenhum chamado encontrado".
- **RF07** O botão "Sair" volta para o login.

## Tela 3: Novo chamado
- **RF08** Título obrigatório, de 5 a 50 caracteres. Espaços no início e no fim não contam.
- **RF09** Descrição obrigatória, de 10 a 200 caracteres. Espaços no início e no fim não contam.
- **RF10** Prioridade obrigatória: Baixa, Média ou Alta.
- **RF11** Todo chamado novo nasce com o status "Aberto".
- **RF12** "Cancelar" volta para a lista e descarta o que foi digitado.

## Tela 4: Detalhes
- **RF13** Exibir os dados do chamado.
- **RF14** O status segue a ordem Aberto > Em andamento > Resolvido, sem pular etapas nem voltar.
- **RF15** Chamado "Resolvido" não pode ser alterado.
