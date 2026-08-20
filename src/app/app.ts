import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular com Isabelly Caroline');
  
  // Lista de fatos/curiosidades sobre o Angular
  protected readonly facts = signal([
    'O Angular foi criado originalmente em 2009 sob o nome AngularJS, mas foi totalmente reescrito em 2016 e passou a se chamar apenas Angular.',
    'A reatividade moderna do Angular é baseada em Signals, que notificam o framework exatamente sobre quais partes da interface precisam ser atualizadas.',
    'Os Standalone Components eliminam a necessidade dos antigos NgModules, tornando a estrutura de arquivos e o aprendizado muito mais simples!',
    'A nova sintaxe de fluxo de controle (como @if e @for) torna o código dos templates muito mais limpo, eficiente e legível do que as antigas diretivas *ngIf e *ngFor.',
    'Angular é amplamente utilizado por grandes empresas globais, incluindo Google, Microsoft, Forbes, PayPal, Upwork e muitas outras.'
  ]);

  // Índice do fato atual
  protected readonly currentFactIndex = signal(0);

  // Fato selecionado computado
  protected readonly currentFact = computed(() => this.facts()[this.currentFactIndex()]);

  // Contador de curtidas
  protected readonly likes = signal(0);

  // Método para ir para o próximo fato
  protected nextFact(): void {
    const nextIndex = (this.currentFactIndex() + 1) % this.facts().length;
    this.currentFactIndex.set(nextIndex);
  }

  // Método para ir para o fato anterior
  protected prevFact(): void {
    const prevIndex = (this.currentFactIndex() - 1 + this.facts().length) % this.facts().length;
    this.currentFactIndex.set(prevIndex);
  }

  // Método para curtir a página
  protected likePage(): void {
    this.likes.update(current => current + 1);
  }
}

