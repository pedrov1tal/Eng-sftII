/**
 * EXEMPLO COM OBSERVER
 *
 * Subject e observers dependem de um contrato comum. O canal não precisa
 * conhecer os usuários concretos e aceita inscrições em tempo de execução.
 */
interface Observer {
  atualizar(video: string): void;
}

interface Subject {
  adicionar(observer: Observer): void;
  remover(observer: Observer): void;
  notificar(video: string): void;
}

class Usuario implements Observer {
  constructor(private readonly nome: string) {}

  atualizar(video: string): void {
    console.log(`${this.nome} recebeu a notificação: ${video}`);
  }
}

class Canal implements Subject {
  private readonly inscritos = new Set<Observer>();

  adicionar(observer: Observer): void {
    this.inscritos.add(observer);
  }

  remover(observer: Observer): void {
    this.inscritos.delete(observer);
  }

  notificar(video: string): void {
    this.inscritos.forEach((inscrito) => inscrito.atualizar(video));
  }

  publicarVideo(video: string): void {
    console.log(`\nVídeo publicado: "${video}"`);
    this.notificar(video);
  }
}

console.log("=== OBSERVER: exemplo com o padrão ===");

const canal = new Canal();
const pedro = new Usuario("Pedro");
const henrique = new Usuario("Henrique");
const maria = new Usuario("Maria");

canal.adicionar(pedro);
canal.adicionar(henrique);
canal.adicionar(maria);
canal.publicarVideo("Aprendendo Observer");

canal.remover(henrique);

console.log("\nHenrique cancelou a inscrição.");
canal.publicarVideo("Observer na prática");

export {};
