# Simulador de Negociação - Automação BDD (End-to-End)

Este é um laboratório prático focado em Qualidade de Software, onde construí uma arquitetura de testes de ponta a ponta (Backend e Frontend) utilizando a metodologia BDD.

Todo o ambiente de desenvolvimento e testes foi isolado em containers, garantindo que o projeto rode perfeitamente em qualquer máquina sem gerar conflitos de versão.

## Tecnologias Utilizadas

* **Backend:** PHP com a biblioteca **Behat** para testar as regras de negócio matemáticas.
* **Frontend:** HTML/JS simples testado visualmente com **Cypress** e **Cucumber**.
* **Infraestrutura:** **Docker** e **Docker Compose** para orquestrar os containers do servidor web e do ambiente de testes.

## A Regra de Negócio

O cenário de teste principal foi escrito em Gherkin e reaproveitado tanto para validar a matemática do servidor quanto para validar a experiência visual do usuário na tela:

```gherkin
Cenario: Pagamento à vista com 10% de desconto na tela
  Dado que o cliente acessa o simulador de negociação
  E a dívida inicial exibida é de "100.00" reais
  Quando ele clica no botão de pagar "à vista"
  Então o sistema deve exibir a mensagem "O valor final da dívida deve ser 90 reais".

Como rodar o projeto na sua máquina:
Como o projeto está todo estruturado em containers, você só precisa ter o Docker instalado. Não é necessário instalar o PHP ou o Node.js na sua máquina local!

1. Suba o servidor do site
No seu terminal, digite o comando abaixo para ligar o container do site em segundo plano:
Bash
docker-compose up -d site
(O site ficará disponível em http://localhost:8000)

2. Rode os testes visuais
Com o site rodando, execute o comando abaixo para iniciar o container de testes. O Cypress rodará em modo Headless (invisível) e fará todas as validações:
Bash
docker-compose run --rm testes cypress run

Evidências
Como o Cypress roda por dentro do container em modo invisível, ele está configurado para gravar automaticamente um vídeo da execução e salvar as fotos (screenshots) em caso de falha. Após rodar os testes, verifique a pasta cypress/videos/ para assistir à automação interagindo com a tela!