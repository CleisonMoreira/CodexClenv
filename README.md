# Rafa Moreira Baby — Gestão do Ateliê

Base de domínio do sistema de gestão do ateliê **Rafa Moreira Baby**. Esta primeira entrega documenta o produto, modela o banco de dados local em SQLite e implementa o motor financeiro isolado da interface.

## Começando

Requer Node.js 20 ou superior.

```bash
npm install
cp .env.example .env
npm run db:validate
npm run check
```

## Estrutura atual

- `lib/domain`: tipos compartilhados, expressos em centavos e pontos-base;
- `lib/calculations`: cálculos puros de custo, taxas, lucro e preço sugerido;
- `prisma/schema.prisma`: modelo relacional inicial para SQLite;
- `tests`: cenários automatizados do motor financeiro;
- documentos `PROJECT.md`, `BUSINESS_RULES.md`, `DATABASE.md`, `ROADMAP.md`, `DESIGN_SYSTEM.md` e `TASKS.md`: fonte de verdade funcional.

Ainda não há interface nem dados reais. Taxas presentes nos testes são somente cenários de verificação e nunca configuração de produção.
