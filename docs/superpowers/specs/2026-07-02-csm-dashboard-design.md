# Projeto: Painel de Performance CSM

## 1. Nome do projeto
- **Painel de Performance CSM**

## 2. Objetivo principal do painel
- Acompanhar performance profissional em gestão de contas, onboarding e sucesso do cliente.
- Identificar rapidamente gargalos operacionais e riscos de churn.
- Priorizar ações com foco em geração de valor e resultados mensuráveis.
- Produzir um relatório visual e profissional para a liderança.

## 3. Estrutura das páginas do dashboard
### Abas recomendadas
- `Config`: parâmetros, legendas, metas e classificação de risco.
- `Dados`: base de entrada com todos os clientes e indicadores operacionais.
- `KPIs`: cálculos e métricas consolidadas.
- `Dashboard`: visual final com cartões, gráficos e alertas.

### Mini-layout do `Dashboard`
1. Título + data de atualização
2. Cartões de resumo para métricas mais importantes
3. Gráficos de tendência e distribuição
4. Tabela de prioridades e clientes críticos
5. Bloco de ações recomendadas

## 4. Lista de indicadores principais
### Essenciais para início (MVP)
- Clientes acompanhados
- Clientes ativos em carteira
- Clientes em risco
- Tempo médio de resposta
- Contatos realizados
- Reuniões realizadas
- Clientes em implantação
- Clientes com implantação finalizada
- Tempo médio de implantação
- Clientes com risco de cancelamento
- Receita sob gestão
- NPS / nota de satisfação
- Tarefas concluídas
- Tarefas atrasadas
- Follow-ups pendentes

### Para fase 2
- Clientes sem resposta
- Pendências abertas por cliente
- Pendências resolvidas
- Etapas concluídas por cliente
- Clientes parados por falta de retorno
- Clientes com configuração pendente
- Clientes que precisam de treinamento
- Status geral da implantação
- Clientes usando recursos principais
- Clientes com baixa adesão ao sistema
- Motivos de risco ou cancelamento
- Clientes recuperados
- Clientes com oportunidade de expansão
- Módulos ativos por cliente
- Módulos contratados, mas não utilizados
- Possíveis upsells identificados
- Upsells realizados
- Clientes inadimplentes
- Clientes com cobrança em aberto
- Clientes com solicitação de cancelamento
- Receita em risco
- Receita recuperada
- Reclamações recebidas
- Elogios recebidos
- Principais motivos de insatisfação
- Principais dúvidas dos clientes
- Volume de suporte acionado
- Clientes com problemas recorrentes
- Demandas internas enviadas
- Demandas internas resolvidas
- Prioridades da semana

## 5. Fórmulas ou lógica de cálculo de cada indicador
### Fórmulas do Google Sheets para o MVP
- `Clientes acompanhados` = `CONT.VALORES(Dados!A2:A)`
- `Clientes ativos em carteira` = `CONT.SE(Dados!Status;"Ativo")`
- `Clientes em risco` = `CONT.SE(Dados!Risco;"Alto") + CONT.SE(Dados!Risco;"Médio")`
- `Tempo médio de resposta` = `MÉDIA(SE(Dados!TempoResposta>0;Dados!TempoResposta))`
- `Contatos realizados` = `SOMA(Dados!ContatosRealizados)`
- `Reuniões realizadas` = `SOMA(Dados!ReunioesRealizadas)`
- `Clientes em implantação` = `CONT.SE(Dados!Fase;"Implantação")`
- `Clientes com implantação finalizada` = `CONT.SE(Dados!Fase;"Implantação finalizada")`
- `Tempo médio de implantação` = `MÉDIA(SE(Dados!Fase="Implantação finalizada";Dados!TempoImplantacao))`
- `Clientes com risco de cancelamento` = `CONT.SE(Dados!RiscoCancelar;"Sim")`
- `Receita sob gestão` = `SOMA(Dados!ReceitaMensal)`
- `NPS ou nota de satisfação` = `MÉDIA(SE(Dados!Satisfacao>0;Dados!Satisfacao))`
- `Tarefas concluídas` = `SOMASE(Dados!StatusTarefa;"Concluída";Dados!QtdeTarefas)`
- `Tarefas atrasadas` = `SOMASES(Dados!QtdeTarefas;Dados!StatusTarefa;"Pendente";Dados!DataPrevista;"<"&HOJE())`
- `Follow-ups pendentes` = `SOMA(Dados!FollowUpsPendentes)`

### Lógica para indicadores mais avançados
- `Clientes sem resposta` = `CONT.SE(Dados!SemResposta;"Sim")`
- `Etapas concluídas por cliente` = `MÉDIA(SE(Dados!EtapasImplantadas>0;Dados!EtapasImplantadas))`
- `Clientes parados por falta de retorno` = `CONT.SE(Dados!MotivoParada;"Aguardando cliente")`
- `Módulos contratados, mas não utilizados` = `CONT.SE(Dados!UsaModulo;"Não")`
- `Receita em risco` = `SOMA(SE(Dados!RiscoCancelar="Sim";Dados!ReceitaMensal;0))`
- `Receita recuperada` = `SOMA(SE(Dados!Recuperado="Sim";Dados!ReceitaMensal;0))`

## 6. Sugestão de filtros
- Intervalo de datas
- Segmento do cliente
- Responsável / dono da carteira
- Status do cliente
- Fase do processo
- Classificação de risco
- Tipo de restaurante ou região
- Módulos contratados
- Prioridade da semana

## 7. Sugestão de gráficos
- Cartões KPI para métricas-chave
- Linha de tendência de clientes ativos vs clientes em risco
- Barras de contatos e reuniões por semana
- Pizza de status da carteira
- Funil de implantação (`Iniciado`, `Em andamento`, `Finalizado`)
- Gráfico de barras de motivos de risco ou cancelamento
- Gráfico de barras de tarefas concluídas vs atrasadas
- Tabela de clientes críticos ordenada por prioridade

## 8. Sugestão de cores e organização visual
- Plano de cores:
  - Verde: indicadores positivos / OK
  - Amarelo: atenção / médio
  - Laranja/Vermelho: críticos / urgentes
  - Azul escuro: títulos e fundo de cartões
  - Cinza claro: separação e áreas de apoio
- Visual limpo:
  - Fonte simples
  - Bordas leves
  - Cartões com valores grandes e legenda pequena
  - Mantém o foco em até 6 indicadores principais no topo

## 9. Modelo de banco de dados ou planilha inicial
### Abas e propósito
- `Config`: parâmetros fixos, metas e legendas
- `Dados`: cadastro de cliente e métricas de performance
- `KPIs`: tabela de métricas consolidadas e cálculos
- `Dashboard`: visual de alto nível com cartões e gráficos

### Estrutura da aba `Config`
- Meta NPS
- Meta de Tempo de Resposta (h)
- Meta de Tarefas Atrasadas
- Intervalos de alerta de risco
- Legendagem de status e fase

### Estrutura da aba `Dados`
Colunas sugeridas:
1. Cliente
2. Segmento
3. Responsável
4. Status
5. Risco
6. Fase
7. Último contato
8. Próximo follow-up
9. Contatos realizados (últimos 7 dias)
10. Reuniões realizadas (últimos 7 dias)
11. Tempo de resposta (h)
12. Pendências abertas
13. Pendências resolvidas
14. Etapas de implantação concluídas
15. Tempo de implantação (dias)
16. Motivo de risco
17. Módulos contratados
18. Módulos ativos
19. Receita mensal
20. Solicitação de cancelamento
21. Receita em risco
22. NPS / nota de satisfação
23. Reclamações recebidas
24. Elogios recebidos
25. Tarefas concluídas
26. Tarefas atrasadas
27. Follow-ups pendentes
28. Prioridade da semana
29. Observações / Próxima ação

### Estrutura da aba `KPIs`
- Clientes acompanhados
- Clientes ativos
- Clientes em risco
- Tempo médio de resposta
- Contatos realizados
- Reuniões realizadas
- Clientes em implantação
- Implantação finalizada
- Tempo médio de implantação
- Clientes em risco de cancelamento
- Receita sob gestão
- NPS médio
- Tarefas concluídas
- Tarefas atrasadas
- Follow-ups pendentes

## 10. Informações para coletar
### Diário
- Contatos realizados
- Reuniões feitas
- Respostas enviadas
- Follow-ups pendentes
- Status de cliente atualizado
- Pendências abertas e resolvidas
- Clientes sem resposta
- Prioridades do dia

### Semanal
- Clientes ativos em carteira
- Clientes em risco
- Clientes em implantação
- Tarefas concluídas / atrasadas
- NPS / satisfação
- Possíveis upsells identificados
- Reuniões realizadas na semana
- Demandas internas abertas / resolvidas

### Mensal
- Receita sob gestão
- Receita em risco
- Receita recuperada
- Upsells realizados
- Clientes recuperados
- Tempo médio de implantação
- Tendências de risco e satisfação

## 11. Como classificar clientes por status, risco e prioridade
### Status
- `Ativo`: cliente usando a plataforma e com atendimento normal
- `Em implantação`: cliente em onboarding ou configuração ativa
- `Em risco`: cliente com baixa adesão ou sinais de cancelamento
- `Parado`: cliente aguardando retorno ou aprovação do cliente
- `Recuperado`: cliente que apresentou melhoria após ação

### Risco
- `Alto`: cancelamento solicitado, sem resposta ou NPS baixo
- `Médio`: baixa adesão, pendências abertas ou falta de treinamento
- `Baixo`: uso ativo, comunicação fluida e satisfação boa

### Prioridade
- `Alta`: risco de churn, implantação crítica ou cliente estratégico
- `Média`: acompanhamento regular com pontos de atenção
- `Baixa`: cliente estável e sem necessidade urgente

## 12. Como transformar esse painel em uma ferramenta de decisão
- Use os indicadores do `Dashboard` para responder:
  1. O que está indo bem?
  2. Onde o risco está aumentando?
  3. Quais clientes precisam de ação imediata?
- Inclua um bloco de `Ações recomendadas` com 3 prioridades claras.
- Ordene a tabela de clientes críticos por `Risco` + `Prioridade`.
- Atualize semanalmente e use a planilha como checkpoint antes de reuniões de alinhamento.
- Associe cada mudança de status a uma ação registrada em `Observações / Próxima ação`.

## 13. Sugestão de MVP simples para começar
### MVP de planilha Google Sheets
- `Dados` com os campos principais e entrada manual por cliente
- `KPIs` com os 14 indicadores essenciais
- `Dashboard` com até 6 cartões principais e 2 gráficos
- Filtro simples por `Status` e `Risco`
- Uso diário para atualizar contatos, follow-ups e status

### Prioridade inicial
1. Clientes acompanhados
2. Clientes ativos
3. Clientes em risco
4. Contatos e reuniões
5. Implantação em andamento
6. Receita sob gestão
7. Tarefas concluídas / atrasadas
8. Follow-ups pendentes

## 14. Sugestão de evolução futura
- Adicionar abas para: atendimento, onboarding, sucesso, financeiro
- Criar importação automática de dados do CRM ou sistema SaaS
- Construir alertas com formatação condicional para riscos críticos
- Adicionar painéis de expansão e churn
- Integrar com Google Forms ou apps para coleta automática
- Evoluir para um dashboard web com filtros dinâmicos e relatórios periódicos
- Criar uma camada de metas e resultados mensuráveis por trimestre

---

## Observação final
Este modelo é pensado para ser prático, objetivo e visual, sem exageros. O foco é dar resultado imediato na operação e permitir evolução controlada.
