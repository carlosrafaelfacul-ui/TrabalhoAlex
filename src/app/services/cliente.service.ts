import { Injectable } from '@angular/core';
import { Cliente } from '../model/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private clientes: Cliente[] = [
    {
      id: 1,
      nome: 'Ana Souza',
      email: 'ana@email.com',
      telefone: '(11) 12345-6789',
      servico: 'Corte de cabelo',
      data: '2026-04-02',
      horario: '09:00'
    },
    {
      id: 2,
      nome: 'Claudio Silva',
      email: 'claudio@email.com',
      telefone: '(11) 98765-4321',
      servico: 'Coloracao',
      data: '2026-04-02',
      horario: '14:30'
    },
    {
      id: 3,
      nome: 'Mariana Oliveira',
      email: 'teste@outlook.com',
      telefone: '(11) 55555-5555',
      servico: 'Manicure',
      data: '2026-04-03',
      horario: '11:00'
    }
  ];

  listar(): Cliente[] {
    return [...this.clientes];
  }

  inserir(cliente: Cliente): void {
    cliente.id = this.gerarNovoId();
    this.clientes.push({ ...cliente });
  }

  alterar(cliente: Cliente): void {
    const indice = this.clientes.findIndex(c => c.id === cliente.id);

    if (indice !== -1) {
      this.clientes[indice] = { ...cliente };
    }
  }

  remover(id: number): void {
    this.clientes = this.clientes.filter(c => c.id !== id);
  }

  private gerarNovoId(): number {
    if (this.clientes.length === 0) {
      return 1;
    }

    return Math.max(...this.clientes.map(c => c.id)) + 1;
  }
}
