# Casos de teste

Status: **Passou**, **Falhou** ou **Pendente** (ainda não executado).

| ID | Requisito | Cenário | Passos | Resultado esperado | Resultado obtido | Status |
|----|-----------|---------|--------|--------------------|------------------|--------|
| CT01 | RF01 | Login com campos vazios | 1. Abrir o sistema 2. Clicar em "Entrar" | Não entrar e avisar para preencher e-mail e senha | Não entrou e exibiu "Preencha e-mail e senha" | Passou |
| CT02 | RF02 | Login com dados corretos | 1. Informar `qa@teste.com` e `Teste123` 2. Clicar em "Entrar" | Abrir a lista de chamados | Abriu a lista | Passou |
| CT03 | RF02 | Senha toda em maiúsculas | 1. Informar `qa@teste.com` e `TESTE123` 2. Clicar em "Entrar" | Recusar o acesso | Permitiu o acesso (BUG03) | Falhou |
| CT04 | RF03 | Senha errada | 1. Informar `qa@teste.com` e `Teste124` 2. Clicar em "Entrar" | Exibir "E-mail ou senha inválidos" | Não entrou e exibiu "E-mail ou senha inválidos" | Passou |
| CT05 | RF03 | E-mail errado | 1. Informar `outro@teste.com` e `Teste123` 2. Clicar em "Entrar" | Exibir "E-mail ou senha inválidos" | Não entrou e exibiu "E-mail ou senha inválidos" | Passou |
| CT06 | RF04 | Dados e ordem da lista | 1. Fazer login 2. Observar a lista | Número, título, prioridade e status, do mais novo para o mais antigo | Exibiu número, título, prioridade e status, do mais novo para o mais antigo | Passou |
| CT07 | RF05 | Filtro "Aberto" | 1. Na lista, filtrar por "Aberto" | Só chamados com status Aberto | Exibiu só chamados com status Aberto | Passou |
| CT08 | RF06 | Filtro sem resultados | 1. Restaurar dados iniciais 2. Filtrar por "Resolvido" | Exibir "Nenhum chamado encontrado" | Tela vazia, sem mensagem (BUG04) | Falhou |
| CT09 | RF07 | Botão "Sair" | 1. Na lista, clicar em "Sair" | Voltar para o login | Voltou para a tela de login | Passou |
| CT10 | RF08 | Título com 4 caracteres | 1. Em "Novo chamado", título `abcd` 2. Preencher os demais campos 3. Salvar | Recusar | Recusou e exibiu "O título deve ter de 5 a 50 caracteres" | Passou |
| CT11 | RF08 | Título com 5 caracteres | 1. Título `abcde` 2. Preencher os demais campos 3. Salvar | Aceitar | Chamado criado | Passou |
| CT12 | RF08 | Título com 50 caracteres | 1. Título com 50 caracteres 2. Preencher os demais campos 3. Salvar | Aceitar | Chamado criado | Passou |
| CT13 | RF08 | Título com 51 caracteres | 1. Título `AAAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDDDDDDDEEEEEEEEEEF` 2. Preencher os demais campos 3. Salvar | Recusar | Chamado criado (BUG02) | Falhou |
| CT14 | RF08 | Título só com espaços | 1. Título com 10 espaços 2. Preencher os demais campos 3. Salvar | Recusar | Chamado criado em branco (BUG01) | Falhou |
| CT15 | RF09 | Descrição com 9 caracteres | 1. Descrição com 9 caracteres 2. Preencher os demais campos 3. Salvar | Recusar | Recusou e exibiu "A descrição deve ter de 10 a 200 caracteres" | Passou |
| CT16 | RF09 | Descrição com 201 caracteres | 1. Descrição com 201 caracteres 2. Preencher os demais campos 3. Salvar | Recusar | Recusou e exibiu "A descrição deve ter de 10 a 200 caracteres" | Passou |
| CT17 | RF10 | Prioridade não selecionada | 1. Preencher título e descrição, deixar "Selecione" 2. Salvar | Recusar | Recusou e exibiu "Selecione a prioridade" | Passou |
| CT18 | RF11 | Status do chamado novo | 1. Criar um chamado válido 2. Observar o status na lista | Status "Aberto" | Chamado criado com status Aberto | Passou |
| CT19 | RF12 | Cancelar descarta os dados | 1. Preencher o formulário 2. Clicar em "Cancelar" 3. Clicar em "Novo chamado" | Campos vazios | Dados mantidos (BUG05) | Falhou |
| CT20 | RF13 | Dados na tela de detalhes | 1. Abrir um chamado da lista | Título, descrição, prioridade e status corretos | Exibiu título, descrição, prioridade e status corretos | Passou |
| CT21 | RF14 | Aberto para Em andamento | 1. Abrir chamado Aberto 2. Selecionar "Em andamento" 3. Clicar em "Atualizar status" | Permitir | Status alterado para Em andamento | Passou |
| CT22 | RF14 | Aberto para Resolvido | 1. Abrir chamado Aberto 2. Selecionar "Resolvido" 3. Clicar em "Atualizar status" | Bloquear | Permitiu a alteração (BUG06) | Falhou |
| CT23 | RF14 | Em andamento para Resolvido | 1. Abrir chamado Em andamento 2. Selecionar "Resolvido" 3. Clicar em "Atualizar status" | Permitir | Status alterado para Resolvido | Passou |
| CT24 | RF14 | Em andamento para Aberto | 1. Abrir chamado Em andamento 2. Selecionar "Aberto" 3. Clicar em "Atualizar status" | Bloquear | Bloqueou e exibiu "O chamado não pode voltar para Aberto" | Passou |
| CT25 | RF15 | Alterar chamado Resolvido | 1. Abrir chamado Resolvido 2. Selecionar outro status 3. Clicar em "Atualizar status" | Bloquear | Bloqueou e exibiu "Chamado resolvido não pode ser alterado" | Passou |

**Resumo:** 25 casos executados: 19 passaram e 6 falharam (cada falha tem um bug registrado, BUG01 a BUG06).

---

# Bugs encontrados

## BUG01 - Novo chamado: sistema aceita título só com espaços

**Requisito:** RF08
**Severidade:** Média | **Prioridade sugerida:** Média

**Pré-condição:** estar autenticado no sistema.

**Passos:**

1. Abrir a tela "Novo chamado".
2. No campo "Título", digitar 10 espaços.
3. Preencher os demais campos com dados válidos.
4. Clicar em "Salvar".

**Resultado esperado:** o chamado não é criado e o sistema avisa que o título é obrigatório.

**Resultado obtido:** o chamado é criado com o título em branco.

## BUG02 - Novo chamado: sistema aceita título com 51 caracteres

**Requisito:** RF08
**Severidade:** Baixa | **Prioridade sugerida:** Baixa

**Pré-condição:** estar autenticado no sistema.

**Passos:**

1. Abrir a tela "Novo chamado".
2. No campo "Título", colar `AAAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDDDDDDDEEEEEEEEEEF` (51 caracteres).
3. Preencher os demais campos com dados válidos.
4. Clicar em "Salvar".

**Resultado esperado:** o chamado não é criado e o sistema informa que o título deve ter de 5 a 50 caracteres.

**Resultado obtido:** o chamado é criado com o título de 51 caracteres.

## BUG03 - Login: sistema não diferencia maiúsculas e minúsculas na senha

**Requisito:** RF02, RF03
**Severidade:** Alta | **Prioridade sugerida:** Alta

**Pré-condições:**

- Estar na tela de login.
- Usuário cadastrado: `qa@teste.com`, senha `Teste123`.

**Passos:**

1. Abrir a tela de login.
2. No campo "E-mail", digitar `qa@teste.com`.
3. No campo "Senha", digitar `TESTE123`.
4. Clicar em "Entrar".

**Resultado esperado:** o acesso é recusado e aparece "E-mail ou senha inválidos".

**Resultado obtido:** o sistema autentica o usuário e abre a lista de chamados.

## BUG04 - Lista de chamados: filtro sem resultados não mostra mensagem

**Requisito:** RF06
**Severidade:** Baixa | **Prioridade sugerida:** Baixa

**Pré-condições:**

- Estar autenticado no sistema.
- Dados iniciais restaurados (nenhum chamado "Resolvido").

**Passos:**

1. Abrir a tela "Chamados".
2. No filtro de status, selecionar "Resolvido".

**Resultado esperado:** o sistema exibe "Nenhum chamado encontrado".

**Resultado obtido:** a lista fica vazia, sem nenhuma mensagem.

## BUG05 - Novo chamado: botão "Cancelar" não descarta os dados digitados

**Requisito:** RF12
**Severidade:** Média | **Prioridade sugerida:** Média

**Pré-condição:** estar autenticado no sistema.

**Passos:**

1. Na tela "Chamados", clicar em "Novo chamado".
2. Preencher os campos:
   - Título: `Teste de cancelamento`
   - Descrição: `Descrição usada para testar o botão Cancelar`
   - Prioridade: `Alta`
3. Clicar em "Cancelar".
4. Clicar novamente em "Novo chamado".

**Resultado esperado:** todos os campos do formulário estão vazios.

**Resultado obtido:** os campos continuam com os dados da tentativa cancelada.

## BUG06 - Detalhes: sistema permite mudar o status de Aberto direto para Resolvido

**Requisito:** RF14
**Severidade:** Média | **Prioridade sugerida:** Média

**Pré-condições:**

- Estar autenticado no sistema.
- Existir um chamado com status "Aberto".

**Passos:**

1. Na tela "Chamados", abrir um chamado com status "Aberto".
2. No campo "Status", selecionar "Resolvido".
3. Clicar em "Atualizar status".

**Resultado esperado:** a alteração é bloqueada, pois o fluxo deve ser Aberto, Em andamento, Resolvido, sem pular etapas.

**Resultado obtido:** o status é alterado para "Resolvido".# Casos de teste

Status: **Passou**, **Falhou** ou **Pendente** (ainda não executado).

| ID | Requisito | Cenário | Passos | Resultado esperado | Resultado obtido | Status |
|----|-----------|---------|--------|--------------------|------------------|--------|
| CT01 | RF01 | Login com campos vazios | 1. Abrir o sistema 2. Clicar em "Entrar" | Não entrar e avisar para preencher e-mail e senha | Não entrou e exibiu "Preencha e-mail e senha" | Passou |
| CT02 | RF02 | Login com dados corretos | 1. Informar `qa@teste.com` e `Teste123` 2. Clicar em "Entrar" | Abrir a lista de chamados | Abriu a lista | Passou |
| CT03 | RF02 | Senha toda em maiúsculas | 1. Informar `qa@teste.com` e `TESTE123` 2. Clicar em "Entrar" | Recusar o acesso | Permitiu o acesso (BUG03) | Falhou |
| CT04 | RF03 | Senha errada | 1. Informar `qa@teste.com` e `Teste124` 2. Clicar em "Entrar" | Exibir "E-mail ou senha inválidos" | Não entrou e exibiu "E-mail ou senha inválidos" | Passou |
| CT05 | RF03 | E-mail errado | 1. Informar `outro@teste.com` e `Teste123` 2. Clicar em "Entrar" | Exibir "E-mail ou senha inválidos" | Não entrou e exibiu "E-mail ou senha inválidos" | Passou |
| CT06 | RF04 | Dados e ordem da lista | 1. Fazer login 2. Observar a lista | Número, título, prioridade e status, do mais novo para o mais antigo | Exibiu número, título, prioridade e status, do mais novo para o mais antigo | Passou |
| CT07 | RF05 | Filtro "Aberto" | 1. Na lista, filtrar por "Aberto" | Só chamados com status Aberto | Exibiu só chamados com status Aberto | Passou |
| CT08 | RF06 | Filtro sem resultados | 1. Restaurar dados iniciais 2. Filtrar por "Resolvido" | Exibir "Nenhum chamado encontrado" | Tela vazia, sem mensagem (BUG04) | Falhou |
| CT09 | RF07 | Botão "Sair" | 1. Na lista, clicar em "Sair" | Voltar para o login | Voltou para a tela de login | Passou |
| CT10 | RF08 | Título com 4 caracteres | 1. Em "Novo chamado", título `abcd` 2. Preencher os demais campos 3. Salvar | Recusar | Recusou e exibiu "O título deve ter de 5 a 50 caracteres" | Passou |
| CT11 | RF08 | Título com 5 caracteres | 1. Título `abcde` 2. Preencher os demais campos 3. Salvar | Aceitar | Chamado criado | Passou |
| CT12 | RF08 | Título com 50 caracteres | 1. Título com 50 caracteres 2. Preencher os demais campos 3. Salvar | Aceitar | Chamado criado | Passou |
| CT13 | RF08 | Título com 51 caracteres | 1. Título `AAAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDDDDDDDEEEEEEEEEEF` 2. Preencher os demais campos 3. Salvar | Recusar | Chamado criado (BUG02) | Falhou |
| CT14 | RF08 | Título só com espaços | 1. Título com 10 espaços 2. Preencher os demais campos 3. Salvar | Recusar | Chamado criado em branco (BUG01) | Falhou |
| CT15 | RF09 | Descrição com 9 caracteres | 1. Descrição com 9 caracteres 2. Preencher os demais campos 3. Salvar | Recusar | Recusou e exibiu "A descrição deve ter de 10 a 200 caracteres" | Passou |
| CT16 | RF09 | Descrição com 201 caracteres | 1. Descrição com 201 caracteres 2. Preencher os demais campos 3. Salvar | Recusar | Recusou e exibiu "A descrição deve ter de 10 a 200 caracteres" | Passou |
| CT17 | RF10 | Prioridade não selecionada | 1. Preencher título e descrição, deixar "Selecione" 2. Salvar | Recusar | Recusou e exibiu "Selecione a prioridade" | Passou |
| CT18 | RF11 | Status do chamado novo | 1. Criar um chamado válido 2. Observar o status na lista | Status "Aberto" | Chamado criado com status Aberto | Passou |
| CT19 | RF12 | Cancelar descarta os dados | 1. Preencher o formulário 2. Clicar em "Cancelar" 3. Clicar em "Novo chamado" | Campos vazios | Dados mantidos (BUG05) | Falhou |
| CT20 | RF13 | Dados na tela de detalhes | 1. Abrir um chamado da lista | Título, descrição, prioridade e status corretos | Exibiu título, descrição, prioridade e status corretos | Passou |
| CT21 | RF14 | Aberto para Em andamento | 1. Abrir chamado Aberto 2. Selecionar "Em andamento" 3. Clicar em "Atualizar status" | Permitir | Status alterado para Em andamento | Passou |
| CT22 | RF14 | Aberto para Resolvido | 1. Abrir chamado Aberto 2. Selecionar "Resolvido" 3. Clicar em "Atualizar status" | Bloquear | Permitiu a alteração (BUG06) | Falhou |
| CT23 | RF14 | Em andamento para Resolvido | 1. Abrir chamado Em andamento 2. Selecionar "Resolvido" 3. Clicar em "Atualizar status" | Permitir | Status alterado para Resolvido | Passou |
| CT24 | RF14 | Em andamento para Aberto | 1. Abrir chamado Em andamento 2. Selecionar "Aberto" 3. Clicar em "Atualizar status" | Bloquear | Bloqueou e exibiu "O chamado não pode voltar para Aberto" | Passou |
| CT25 | RF15 | Alterar chamado Resolvido | 1. Abrir chamado Resolvido 2. Selecionar outro status 3. Clicar em "Atualizar status" | Bloquear | Bloqueou e exibiu "Chamado resolvido não pode ser alterado" | Passou |

**Resumo:** 25 casos executados: 19 passaram e 6 falharam (cada falha tem um bug registrado, BUG01 a BUG06).

---

# Bugs encontrados

## BUG01 - Novo chamado: sistema aceita título só com espaços

**Requisito:** RF08
**Severidade:** Média | **Prioridade sugerida:** Média

**Pré-condição:** estar autenticado no sistema.

**Passos:**

1. Abrir a tela "Novo chamado".
2. No campo "Título", digitar 10 espaços.
3. Preencher os demais campos com dados válidos.
4. Clicar em "Salvar".

**Resultado esperado:** o chamado não é criado e o sistema avisa que o título é obrigatório.

**Resultado obtido:** o chamado é criado com o título em branco.

## BUG02 - Novo chamado: sistema aceita título com 51 caracteres

**Requisito:** RF08
**Severidade:** Baixa | **Prioridade sugerida:** Baixa

**Pré-condição:** estar autenticado no sistema.

**Passos:**

1. Abrir a tela "Novo chamado".
2. No campo "Título", colar `AAAAAAAAAABBBBBBBBBBCCCCCCCCCCDDDDDDDDDDEEEEEEEEEEF` (51 caracteres).
3. Preencher os demais campos com dados válidos.
4. Clicar em "Salvar".

**Resultado esperado:** o chamado não é criado e o sistema informa que o título deve ter de 5 a 50 caracteres.

**Resultado obtido:** o chamado é criado com o título de 51 caracteres.

## BUG03 - Login: sistema não diferencia maiúsculas e minúsculas na senha

**Requisito:** RF02, RF03
**Severidade:** Alta | **Prioridade sugerida:** Alta

**Pré-condições:**

- Estar na tela de login.
- Usuário cadastrado: `qa@teste.com`, senha `Teste123`.

**Passos:**

1. Abrir a tela de login.
2. No campo "E-mail", digitar `qa@teste.com`.
3. No campo "Senha", digitar `TESTE123`.
4. Clicar em "Entrar".

**Resultado esperado:** o acesso é recusado e aparece "E-mail ou senha inválidos".

**Resultado obtido:** o sistema autentica o usuário e abre a lista de chamados.

## BUG04 - Lista de chamados: filtro sem resultados não mostra mensagem

**Requisito:** RF06
**Severidade:** Baixa | **Prioridade sugerida:** Baixa

**Pré-condições:**

- Estar autenticado no sistema.
- Dados iniciais restaurados (nenhum chamado "Resolvido").

**Passos:**

1. Abrir a tela "Chamados".
2. No filtro de status, selecionar "Resolvido".

**Resultado esperado:** o sistema exibe "Nenhum chamado encontrado".

**Resultado obtido:** a lista fica vazia, sem nenhuma mensagem.

## BUG05 - Novo chamado: botão "Cancelar" não descarta os dados digitados

**Requisito:** RF12
**Severidade:** Média | **Prioridade sugerida:** Média

**Pré-condição:** estar autenticado no sistema.

**Passos:**

1. Na tela "Chamados", clicar em "Novo chamado".
2. Preencher os campos:
   - Título: `Teste de cancelamento`
   - Descrição: `Descrição usada para testar o botão Cancelar`
   - Prioridade: `Alta`
3. Clicar em "Cancelar".
4. Clicar novamente em "Novo chamado".

**Resultado esperado:** todos os campos do formulário estão vazios.

**Resultado obtido:** os campos continuam com os dados da tentativa cancelada.

## BUG06 - Detalhes: sistema permite mudar o status de Aberto direto para Resolvido

**Requisito:** RF14
**Severidade:** Média | **Prioridade sugerida:** Média

**Pré-condições:**

- Estar autenticado no sistema.
- Existir um chamado com status "Aberto".

**Passos:**

1. Na tela "Chamados", abrir um chamado com status "Aberto".
2. No campo "Status", selecionar "Resolvido".
3. Clicar em "Atualizar status".

**Resultado esperado:** a alteração é bloqueada, pois o fluxo deve ser Aberto, Em andamento, Resolvido, sem pular etapas.

**Resultado obtido:** o status é alterado para "Resolvido".