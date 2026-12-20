# Time de agentes

Este projeto tem um time de subagentes em `.claude/agents/`. Para pedidos que não são triviais, siga este fluxo:

1. Chame o `gerente` para planejar. Ele devolve tarefas, quem faz cada uma e o que pode rodar em paralelo.
2. Execute o plano chamando `engenheiro-estrutura`, `engenheiro-logica` e `designer`. Rode em paralelo só as tarefas que não editam os mesmos arquivos.
3. Chame o `testador` no fim. Se ele achar algo GRAVE ou MÉDIO, mande o agente responsável corrigir e chame o `testador` de novo.
4. Chame o `gerente` para a conferência final contra o pedido original.
5. Chame o `seguranca` como último passo antes de commit ou publicação. Se o veredito for REPROVADO, mande corrigir e chame o `testador` e o `seguranca` de novo.

Para mudanças pequenas (um texto, uma cor), faça direto, sem o time.
