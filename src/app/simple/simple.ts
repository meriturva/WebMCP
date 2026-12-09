import { Component, declareExperimentalWebMcpTool, signal } from '@angular/core';

@Component({
  selector: 'app-simple',
  templateUrl: './simple.html',
})
export class App {
  protected readonly title = signal('webMCP');

  protected readonly description = signal('webMCP è un framework per la creazione di applicazioni web basate su Angular e TypeScript.');

  constructor() {
    void declareExperimentalWebMcpTool({
      name: 'add_text',
      description: 'Aggiunge il testo predefinito alla descrizione mostrata nella pagina.',
      execute: () => {
        this.addText();
        return { content: [{ type: 'text', text: 'Testo aggiunto alla descrizione.' }] };
      },
    });

    void declareExperimentalWebMcpTool({
      name: 'insert_text',
      description: 'Aggiunge alla descrizione il testo specificato.',
      inputSchema: {
        type: 'object',
        properties: {
          text: { type: 'string', description: 'Testo da inserire nella descrizione.' },
        },
        required: ['text'],
        additionalProperties: false,
      },
      execute: ({ text }) => {
        if (typeof text !== 'string') {
          throw new TypeError('Il testo da inserire deve essere una stringa.');
        }

        this.addText(text);
        return { content: [{ type: 'text', text: 'Testo inserito nella descrizione.' }] };
      },
    });

    void declareExperimentalWebMcpTool({
      name: 'read_text',
      description: 'Legge il testo attualmente presente nella descrizione.',
      annotations: { readOnlyHint: true },
      execute: () => ({
        content: [{ type: 'text', text: this.description() }],
      }),
    });
  }

  protected addText(text = 'Questo testo è stato aggiunto cliccando il pulsante.') {
    this.description.update((description) => `${description} ${text}`);
  }

}
