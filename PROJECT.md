# Projeto

## Propósito

Criar uma aplicação simples, em português do Brasil, para controlar produtos, materiais, pedidos, custos, preços, taxas, produção, estoque e lucro real do ateliê Rafa Moreira Baby. O nome interno é **Gestão do Ateliê**.

## Usuária principal

A proprietária de um pequeno ateliê artesanal que borda, corta, costura, personaliza e monta kits, vendendo em múltiplos canais. A experiência deve priorizar clareza, uso no celular e baixa carga operacional.

## Problemas resolvidos

- descobrir o custo atualizado de cada produto e kit;
- comparar lucro e margem entre canais com regras vigentes;
- sugerir um preço capaz de alcançar um lucro desejado;
- acompanhar pedidos e personalizações;
- planejar produção e identificar falta de material;
- preservar o cálculo histórico de cada venda.

## Módulos planejados

Dashboard, produtos, materiais, canais e taxas, precificação, pedidos, produção, compras, fornecedores, estoque, financeiro e relatórios.

## Escopo do MVP

Cadastros de produtos, materiais e composição; canais e regras por faixa/vigência; motor de custo, lucro e preço; comparador de canais; pedidos manuais; dashboard básico com dados persistidos.

## Fora do MVP

Integrações com marketplaces, importação automática, fluxo financeiro completo, consumo real com perdas, notificações, anexos avançados, relatórios analíticos e aplicativo nativo.

## Arquitetura-alvo

Next.js (App Router), TypeScript estrito, Tailwind CSS, shadcn/ui, React Hook Form, Zod, Recharts, Prisma e SQLite nesta fase local. PostgreSQL permanece como opção de hospedagem futura. Os cálculos puros permanecem desacoplados do framework e cobertos por Vitest.
