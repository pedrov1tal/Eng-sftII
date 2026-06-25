/**
 * EXEMPLO COM STRATEGY
 *
 * Cada forma de pagamento encapsula seu próprio algoritmo. O checkout
 * depende apenas da interface e pode trocar a estratégia em tempo de execução.
 */
interface EstrategiaPagamento {
  pagar(valor: number): void;
}

class PagamentoPix implements EstrategiaPagamento {
  pagar(valor: number): void {
    const valorComDesconto = valor * 0.9;
    console.log(
      `Pagamento por PIX: ${formatarMoeda(valorComDesconto)} (10% de desconto).`,
    );
  }
}

class PagamentoCartao implements EstrategiaPagamento {
  pagar(valor: number): void {
    const valorComTaxa = valor * 1.03;
    console.log(
      `Pagamento por cartão: ${formatarMoeda(valorComTaxa)} (3% de taxa).`,
    );
  }
}

class PagamentoBoleto implements EstrategiaPagamento {
  pagar(valor: number): void {
    console.log(
      `Boleto gerado no valor de ${formatarMoeda(valor)}, com vencimento em 3 dias.`,
    );
  }
}

class Checkout {
  constructor(private estrategia: EstrategiaPagamento) {}

  alterarEstrategia(estrategia: EstrategiaPagamento): void {
    this.estrategia = estrategia;
  }

  finalizarCompra(valor: number): void {
    console.log(`\nCompra no valor de ${formatarMoeda(valor)}.`);
    this.estrategia.pagar(valor);
  }
}

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

console.log("=== STRATEGY: exemplo com o padrão ===");

const checkout = new Checkout(new PagamentoPix());
checkout.finalizarCompra(200);

checkout.alterarEstrategia(new PagamentoCartao());
checkout.finalizarCompra(200);

checkout.alterarEstrategia(new PagamentoBoleto());
checkout.finalizarCompra(200);

export {};
