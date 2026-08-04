# Regras de negócio

## Convenções financeiras

- Valores monetários são inteiros em centavos; percentuais são inteiros em pontos-base (`10% = 1000`).
- Arredondamentos monetários usam o centavo mais próximo em cada parcela calculada.
- Taxas nunca são constantes da aplicação: vêm de regras cadastradas, com faixa de preço e vigência.
- Um pedido armazena um snapshot dos valores e da regra aplicados. Mudanças posteriores não recalculam vendas antigas.

## Custo de produto

O custo de um componente material é `custo unitário × quantidade × (1 + perda)`. O custo do produto é a soma de materiais, serviços, produtos filhos (kits) e custos adicionais. Componentes inválidos ou negativos são rejeitados.

Unidades são normalizadas antes do cálculo. Exemplo: um rolo de 25 m equivale a 2.500 cm; o custo por centímetro é o custo do rolo dividido por 2.500.

## Taxas e lucro

Para uma data e preço, deve existir exatamente uma regra aplicável. As faixas usam limite mínimo inclusivo e máximo inclusivo ou aberto. Vigências usam início inclusivo e fim inclusivo.

`taxas = comissão + pagamento + taxa fixa`

`receita líquida = preço - taxas - imposto - desconto - frete do vendedor - publicidade`

`lucro líquido = receita líquida - custo do produto`

`margem = lucro líquido ÷ preço × 100`

Percentuais incidem sobre o preço bruto. Descontos subsidiados pela plataforma não são custo do vendedor.

## Preço reverso

O preço sugerido é o menor valor em centavos que, usando uma faixa e vigência válidas, entrega ao menos o lucro desejado. O algoritmo deve revalidar a faixa após calcular o candidato e considerar mudanças de taxa nas fronteiras. Uma soma percentual igual ou superior a 100% é inválida.

## Kits

Kit é um produto composto por outros produtos e/ou materiais. Seu custo é recalculado a partir dos componentes, embalagem específica, serviços e adicionais; não é mantido manualmente como uma cópia desconectada.

## Estoque

Toda entrada, saída, ajuste, reserva ou estorno gera movimentação auditável. No MVP, os materiais previstos são baixados uma única vez quando o pedido entra em produção. Estoque negativo deve exigir confirmação explícita futuramente.

## Pedidos, personalização e produção

Status do MVP: aguardando informações, aguardando produção, em produção, pronto, enviado, concluído e cancelado. Produtos personalizados guardam nome, fonte, cores, tema, desenho, posição, observações e confirmação. Cancelamentos não apagam registros e precisam estornar movimentos quando aplicável.

## Validação e auditoria

Formulários serão validados no cliente e servidor. Exclusões financeiras serão lógicas ou auditáveis. Datas são armazenadas com timezone e exibidas em `dd/MM/yyyy`; moeda é exibida em BRL. Dados de demonstração ficam separados dos reais.
