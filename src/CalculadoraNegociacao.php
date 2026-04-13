<?php

namespace App;

class CalculadoraNegociacao
{
    public function calcularValorFinal(float $valorOriginal, string $formaPagamento): float
    {
        if ($formaPagamento === 'à vista') {
            return $valorOriginal * 0.90; // 10% de desconto
        }

        return $valorOriginal; // Sem desconto
    }
}