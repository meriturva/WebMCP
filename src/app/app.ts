import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('webMCP');

  protected readonly description = signal('webMCP è un framework per la creazione di applicazioni web basate su Angular e TypeScript.');

  protected addText() {
    this.description.set(this.description() + ' Questo testo è stato aggiunto cliccando il pulsante.');
  }

}
