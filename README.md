# Padrões de Projeto: Observer e Strategy

Trabalho da disciplina **Engenharia de Software II**, com exemplos didáticos em TypeScript que comparam soluções sem e com a aplicação de padrões de projeto GoF.

## Integrantes

| Aluno | Padrão estudado | Categoria GoF |
|---|---|---|
| Pedro | Observer | Comportamental |
| Henrique | Strategy | Comportamental |

## Objetivos

- Entender o funcionamento dos padrões Observer e Strategy.
- Comparar implementações com e sem os padrões.
- Identificar vantagens, desvantagens e situações adequadas de uso.
- Demonstrar como os padrões diminuem o acoplamento e facilitam a evolução do código.

## Como executar

É necessário ter o Node.js instalado.

```bash
npm install
npm run observer:sem
npm run observer:com
npm run strategy:sem
npm run strategy:com
```

Para executar todos os exemplos:

```bash
npm run exemplos
```

Para apenas verificar a tipagem e gerar os arquivos JavaScript:

```bash
npm run build
```

---

## 1. Observer

### Definição

O **Observer** define uma relação de dependência de um-para-muitos. Quando o objeto observado, chamado de *Subject*, muda ou produz um evento, todos os seus observadores inscritos são notificados automaticamente.

No exemplo deste projeto:

- o canal é o objeto observado;
- os usuários são os observadores;
- a publicação de um vídeo é o evento;
- cada usuário inscrito recebe uma notificação.

![Diagrama do padrão Observer](imagens/observer.png)

### Exemplo sem o padrão

Arquivo: [`observer/sem-padrao.ts`](observer/sem-padrao.ts)

O canal chama diretamente cada função de notificação:

```ts
publicarVideo(video: string): void {
  console.log(`Vídeo publicado: ${video}`);
  this.notificarPedro(video);
  this.notificarHenrique(video);
  this.notificarJoao(video);
}
```

Essa solução funciona para poucos usuários, mas o canal conhece todos eles. Quando Maria, Lucas ou Ana se inscrevem, a classe precisa ser editada. Isso aumenta o acoplamento e viola o princípio aberto/fechado: o código deveria aceitar extensões sem exigir alterações constantes.

### Exemplo com o padrão

Arquivo: [`observer/com-padrao.ts`](observer/com-padrao.ts)

Os observadores implementam um contrato comum:

```ts
interface Observer {
  atualizar(video: string): void;
}
```

O canal mantém uma coleção de observadores e apenas percorre essa coleção ao publicar:

```ts
publicarVideo(video: string): void {
  this.inscritos.forEach((inscrito) => inscrito.atualizar(video));
}
```

Novos usuários podem ser adicionados ou removidos em tempo de execução sem modificar a lógica de publicação do canal.

### Participantes do Observer

| Participante | Responsabilidade | Exemplo |
|---|---|---|
| Subject | Mantém e notifica observadores | `Canal` |
| Observer | Define o contrato de atualização | `Observer` |
| Concrete Observer | Reage à notificação | `Usuario` |
| Client | Cria e conecta os objetos | Trecho principal do arquivo |

### Pontos fortes

- Reduz o acoplamento entre o emissor e os receptores.
- Permite adicionar e remover observadores em tempo de execução.
- Facilita a distribuição de eventos para vários objetos.
- Evita alterar o objeto observado sempre que surge um novo receptor.

### Pontos fracos

- Uma grande quantidade de observadores pode tornar as notificações custosas.
- A ordem das notificações pode não ser evidente.
- Observadores esquecidos na lista podem causar vazamentos de memória.
- Cadeias de notificações podem dificultar a depuração.
- Uma falha em um observador precisa ser tratada para não afetar os demais.

### Quando usar

- Sistemas de eventos e notificações.
- Interfaces gráficas que reagem a mudanças de estado.
- Publicação e assinatura de mensagens.
- Atualização de diferentes partes de uma aplicação após uma alteração.

---

## 2. Strategy

### Definição

O **Strategy** define uma família de algoritmos, encapsula cada algoritmo em uma classe e permite que eles sejam substituídos durante a execução. O objeto principal delega o trabalho para a estratégia escolhida.

No exemplo deste projeto, uma loja pode calcular pagamentos por PIX, cartão ou boleto sem colocar todas as regras dentro da classe de checkout.

![Diagrama do padrão Strategy](imagens/strategy.png)

### Exemplo sem o padrão

Arquivo: [`strategy/sem-padrao.ts`](strategy/sem-padrao.ts)

A classe usa condicionais para escolher a forma de pagamento:

```ts
if (metodo === "pix") {
  // regra do PIX
} else if (metodo === "cartao") {
  // regra do cartão
} else if (metodo === "boleto") {
  // regra do boleto
}
```

Cada novo método exige a alteração do checkout. Com o crescimento das regras, a classe passa a ter muitas responsabilidades, condicionais extensas e maior risco de regressão.

### Exemplo com o padrão

Arquivo: [`strategy/com-padrao.ts`](strategy/com-padrao.ts)

Todas as estratégias seguem o mesmo contrato:

```ts
interface EstrategiaPagamento {
  pagar(valor: number): void;
}
```

O checkout trabalha apenas com essa abstração:

```ts
class Checkout {
  constructor(private estrategia: EstrategiaPagamento) {}

  finalizarCompra(valor: number): void {
    this.estrategia.pagar(valor);
  }
}
```

Assim, uma estratégia pode ser adicionada ou trocada sem alterar a lógica central do checkout.

### Participantes do Strategy

| Participante | Responsabilidade | Exemplo |
|---|---|---|
| Strategy | Define o contrato do algoritmo | `EstrategiaPagamento` |
| Concrete Strategy | Implementa um algoritmo | `PagamentoPix`, `PagamentoCartao`, `PagamentoBoleto` |
| Context | Usa uma estratégia | `Checkout` |
| Client | Escolhe e fornece a estratégia | Trecho principal do arquivo |

### Pontos fortes

- Elimina grandes estruturas condicionais.
- Isola algoritmos e regras de negócio.
- Facilita testes unitários de cada estratégia.
- Permite trocar o comportamento em tempo de execução.
- Facilita a inclusão de novas estratégias sem alterar o contexto.

### Pontos fracos

- Aumenta a quantidade de classes ou objetos no projeto.
- O cliente precisa conhecer as estratégias disponíveis para escolher uma.
- Pode ser exagerado quando existem poucos algoritmos simples e estáveis.
- Estratégias que precisam de muitos dados do contexto podem criar interfaces complexas.

### Quando usar

- Há várias formas de executar uma mesma operação.
- Existem condicionais extensas para selecionar um algoritmo.
- O algoritmo precisa ser trocado em tempo de execução.
- As regras precisam ser testadas e evoluídas de forma independente.

---

## Comparação entre Observer e Strategy

| Critério | Observer | Strategy |
|---|---|---|
| Intenção | Notificar vários objetos sobre um evento | Trocar o algoritmo usado por um objeto |
| Relação principal | Um-para-muitos | Um contexto para uma estratégia por vez |
| Variação tratada | Quantidade e tipos de interessados | Maneiras diferentes de executar uma tarefa |
| Comunicação | O Subject envia atualizações | O Context delega uma operação |
| Exemplo | Canal notificando inscritos | Checkout escolhendo forma de pagamento |
| Benefício central | Desacoplamento entre emissor e receptores | Desacoplamento entre contexto e algoritmo |
| Risco comum | Fluxo de eventos difícil de acompanhar | Excesso de classes para regras simples |

Os dois são padrões comportamentais e usam composição e interfaces para reduzir acoplamento. A diferença está na intenção: o Observer distribui acontecimentos para vários interessados, enquanto o Strategy seleciona uma entre várias maneiras de realizar uma operação.

## Conclusões do grupo

Os exemplos sem padrão não são necessariamente incorretos. Em programas muito pequenos, eles podem ser suficientes. O problema aparece quando o sistema cresce: a adição de usuários no canal ou de métodos de pagamento obriga alterações frequentes em classes que já funcionavam.

O Observer mostrou-se adequado para situações em que vários objetos precisam reagir ao mesmo evento sem que o emissor conheça os detalhes de cada receptor. O Strategy mostrou-se adequado quando uma operação possui algoritmos alternativos e intercambiáveis.

Concluímos que padrões de projeto não devem ser aplicados apenas para deixar o código mais sofisticado. Eles são úteis quando resolvem um problema concreto de mudança, manutenção, teste ou acoplamento. Quando utilizados no contexto correto, Observer e Strategy deixam o software mais extensível e organizado; quando usados sem necessidade, podem adicionar complexidade desnecessária.

## Referências

- GAMMA, Erich et al. *Design Patterns: Elements of Reusable Object-Oriented Software*. Addison-Wesley, 1994.
- FREEMAN, Eric et al. *Head First Design Patterns*. O'Reilly Media.
- REFACTORING.GURU. *Design Patterns*. Disponível em: <https://refactoring.guru/design-patterns>.

