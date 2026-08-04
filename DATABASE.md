# Banco de dados

O modelo inicial está em `prisma/schema.prisma`, direcionado a SQLite para simplificar a primeira versão local. Dinheiro usa `Int` em centavos, percentuais usam pontos-base e quantidades conversíveis usam `Decimal` do Prisma.

## Entidades e relações

- `Business` isola os dados de cada negócio e possui usuários, clientes, fornecedores, materiais, produtos, canais e pedidos.
- `Product` possui muitos `ProductComponent`; um componente referencia material, produto filho (kit) ou serviço.
- `Supplier` possui compras; itens da compra referenciam materiais.
- `Material` possui um livro-razão de `StockMovement`.
- `SalesChannel` possui muitas `ChannelFeeRule`, cada uma com faixa e vigência.
- `Order` pertence a canal e cliente opcional, contém itens, personalizações e tarefas.

## Histórico imutável da venda

Além da referência opcional à regra, o pedido grava `appliedFeeSnapshot`, parcelas individuais das taxas, custo do produto e lucro estimado. Cada item grava snapshots do produto e custo unitário. Assim, edições cadastrais futuras não alteram a memória financeira do pedido.

## Índices e integridade

Há unicidade de SKU, número do pedido, e-mail e nomes cadastrais dentro do negócio. Índices atendem dashboard por período, fila por status/prazo, consulta de estoque, composição e seleção de regras. Como SQLite não oferece no schema Prisma todas as constraints necessárias, o domínio deve validar valores não negativos, faixa máxima maior que a mínima, vigência final posterior à inicial e exatamente uma referência coerente por tipo de componente.

Sobreposição de faixas/vigências deve ser impedida transacionalmente no serviço; `selectFeeRule` também falha quando encontra zero ou múltiplas regras.

## Auditoria e exclusão

Pedidos usam `deletedAt`; cancelamento e exclusão não removem seu histórico. Movimentações de estoque são acrescentadas, nunca sobrescritas: correções geram ajuste ou estorno. Tabelas financeiras adicionais seguirão o mesmo padrão na versão 3.

## Tabelas futuras

Variações de produto, despesas, transações financeiras, metas e autenticação completa entram quando seus módulos forem priorizados. Elas não foram antecipadas para evitar um schema sem regras confirmadas.

## Migração futura para PostgreSQL

SQLite é uma decisão de infraestrutura temporária e não altera as regras de domínio. Antes do deploy multiusuário, será necessário trocar o provider, gerar migrations PostgreSQL, revisar a precisão de `Decimal`, adicionar constraints nativas e executar uma migração de dados testada. Valores monetários continuarão em centavos durante essa transição.
