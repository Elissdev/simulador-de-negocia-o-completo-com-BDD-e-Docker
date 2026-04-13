#language: pt

Funcionalidade: Negociação de Dívida Visual
  Para incentivar os clientes a quitarem suas pendências
  Como um sistema financeiro
  Eu quero aplicar descontos automáticos de acordo com a forma de pagamento

  Cenario: Pagamento à vista com 10% de desconto na tela
    Dado que o cliente acessa o simulador de negociação
    E a dívida inicial exibida é de "100.00" reais
    Quando ele clica no botão de pagar "à vista"
    Então o sistema deve exibir a mensagem "O valor final da dívida deve ser 90 reais"