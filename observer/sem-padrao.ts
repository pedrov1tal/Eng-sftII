/**
 * EXEMPLO SEM OBSERVER
 *
 * O canal conhece diretamente cada usuário que deve ser notificado.
 * Para adicionar ou remover um inscrito, é necessário alterar esta classe.
 */
class CanalSemObserver {
  publicarVideo(video: string): void {
    console.log(`\nVídeo publicado: "${video}"`);

    this.notificarPedro(video);
    this.notificarHenrique(video);
    this.notificarJoao(video);
  }

  private notificarPedro(video: string): void {
    console.log(`Pedro recebeu a notificação: ${video}`);
  }

  private notificarHenrique(video: string): void {
    console.log(`Henrique recebeu a notificação: ${video}`);
  }

  private notificarJoao(video: string): void {
    console.log(`João recebeu a notificação: ${video}`);
  }
}

console.log("=== OBSERVER: exemplo sem o padrão ===");

const canalSemObserver = new CanalSemObserver();
canalSemObserver.publicarVideo("Aprendendo padrões de projeto");

console.log(
  "\nProblema: para notificar Maria, Lucas ou qualquer novo usuário, " +
    "a classe CanalSemObserver precisa ser modificada.",
);

export {};
