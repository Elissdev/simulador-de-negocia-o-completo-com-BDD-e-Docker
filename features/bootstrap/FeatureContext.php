<?php

use Behat\Behat\Context\Context;
use App\CalculadoraNegociacao;

class FeatureContext implements Context
{
    private float $valorDivida;
    private float $valorFinal;
    private CalculadoraNegociacao $calculadora;

    public function __construct()
    {
        // Iniciamos a nossa calculadora real aqui
        $this->calculadora = new CalculadoraNegociacao();
    }

    /**
     * @Given que o cliente tem uma dívida de :arg1 reais
     */
    public function queOClienteTemUmaDividaDeReais($arg1)
    {
        $this->valorDivida = (float) $arg1;
    }

    /**
     * @When ele escolhe pagar :arg1
     */
    public function eleEscolhePagar($arg1)
    {
        // O teste apenas pede para o sistema calcular, não faz a conta!
        $this->valorFinal = $this->calculadora->calcularValorFinal($this->valorDivida, $arg1);
    }

    /**
     * @Then o valor final da dívida deve ser :arg1 reais
     */
    public function oValorFinalDaDividaDeveSerReais($arg1)
    {
        $valorEsperado = (float) $arg1;

        if ($this->valorFinal !== $valorEsperado) {
            throw new Exception("Erro! Esperado: {$valorEsperado}, Calculado: {$this->valorFinal}");
        }
    }
}