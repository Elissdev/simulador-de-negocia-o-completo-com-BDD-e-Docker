#language: pt

Funcionalidade: Negociação de Dívida
  Para incentivar os clientes a quitarem suas pendências
  Como um sistema financeiro
  Eu quero aplicar descontos automáticos de acordo com a forma de pagamento

  Cenario: Pagamento à vista com 10% de desconto
    Dado que o cliente tem uma dívida de "100" reais
    Quando ele escolhe pagar "à vista"
    Então o valor final da dívida deve ser "90" reais