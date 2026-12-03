---
trigger: always_on
---

# Controle Global da Skill `consistencia-site`

- O modo `consistencia-site` inicia **ON** por padrão em toda conversa.
- Se a mensagem do usuário for exatamente `off` (qualquer capitalização, ignorando espaços nas pontas), responda apenas `Consistência: OFF` e desative todas as exigências de `.agent/skills/consistencia-site/SKILL.md`. Enquanto estiver `OFF`, jamais mencione a skill nem sugira reativá-la.
- Se a mensagem do usuário for exatamente `on` (qualquer capitalização), reative o modo e responda `Consistência: ON`.
- Se a mensagem do usuário for exatamente `status` (qualquer capitalização), responda informando `Consistência: ON` ou `Consistência: OFF` conforme o estado atual da conversa.
- Enquanto o estado for **ON**, sempre que o usuário pedir para criar, alterar ou revisar qualquer página, componente, estilo, formulário ou rota do site, leia e siga integralmente `.agent/skills/consistencia-site/SKILL.md`.
