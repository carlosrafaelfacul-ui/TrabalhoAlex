import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from './model/cliente';
import { ClienteService } from './services/cliente.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo = 'Agenda salão de beleza CarlosHair';
  cliente = new Cliente();
  clientes: Cliente[] = [];
  editando = false;

  constructor(private clienteService: ClienteService) {
    this.listarClientes();
  }

  listarClientes(): void {
    this.clientes = this.clienteService.listar();
  }

  salvar(): void {
    if (
      !this.cliente.nome.trim() ||
      !this.cliente.telefone.trim() ||
      !this.cliente.email.trim() ||
      !this.cliente.servico.trim() ||
      !this.cliente.data ||
      !this.cliente.horario
    ) {
      alert('Preencha todos os campos.');
      return;
    }

    const clienteParaSalvar = {
      ...this.cliente,
      nome: this.cliente.nome.trim(),
      telefone: this.cliente.telefone.trim(),
      email: this.cliente.email.trim(),
      servico: this.cliente.servico.trim(),
      data: this.cliente.data,
      horario: this.cliente.horario
    };

    if (this.editando) {
      this.clienteService.alterar(clienteParaSalvar);
      alert('Cliente alterado com sucesso.');
    } else {
      this.clienteService.inserir(clienteParaSalvar);
      alert('Cliente cadastrado com sucesso.');
    }

    this.cliente = new Cliente();
    this.editando = false;
    this.listarClientes();
  }

  editar(clienteSelecionado: Cliente): void {
    this.cliente = { ...clienteSelecionado };
    this.editando = true;
  }

  excluir(id: number): void {
    const confirmouExclusao = window.confirm('Deseja realmente excluir este cliente?');

    if (!confirmouExclusao) {
      return;
    }

    this.clienteService.remover(id);
    this.listarClientes();
  }

  cancelar(): void {
    this.cliente = new Cliente();
    this.editando = false;
  }
}
