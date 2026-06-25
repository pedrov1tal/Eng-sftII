/**
 * EXEMPLO SEM STRATEGY
 *
 * O checkout contém todas as formas de pagamento e decide qual executar
 * por meio de condicionais.
 */
type MetodoPagamento = "pix" | "cartao" | "boleto";

class CheckoutSemStrategy {
  finalizarCompra(valor: number, metodo: MetodoPagamento): void {
    console.log(`\nCompra no valor de ${formatarMoeda(valor)}.`);

    if (metodo === "pix") {
      const valorComDesconto = valor * 0.9;
      console.log(
        `Pagamento por PIX: ${formatarMoeda(valorComDesconto)} (10% de desconto).`,
      );
    } else if (metodo === "cartao") {
      const valorComTaxa = valor * 1.03;
      console.log(
        `Pagamento por cartão: ${formatarMoeda(valorComTaxa)} (3% de taxa).`,
      );
    } else if (metodo === "boleto") {
      console.log(
        `Boleto gerado no valor de ${formatarMoeda(valor)}, com vencimento em 3 dias.`,
      );
    }
  }
}

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

console.log("=== STRATEGY: exemplo sem o padrão ===");

const checkoutSemStrategy = new CheckoutSemStrategy();
checkoutSemStrategy.finalizarCompra(200, "pix");
checkoutSemStrategy.finalizarCompra(200, "cartao");
checkoutSemStrategy.finalizarCompra(200, "boleto");

console.log(
  "\nProblema: cada novo método de pagamento exige a alteração da classe " +
    "CheckoutSemStrategy e a inclusão de outra condição.",
);

export {};
