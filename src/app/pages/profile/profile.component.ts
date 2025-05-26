import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {
  user: any = {};
  mostrarSenha = false;
  novaSenha = '';

  ngOnInit(): void {
    const dados = localStorage.getItem('userProfile');
    if (dados) {
      this.user = JSON.parse(dados);
    }

    const foto = localStorage.getItem('fotoPerfil');
    if (foto) {
      const img = document.getElementById('fotoPerfil') as HTMLImageElement;
      if (img) {
        img.src = foto;
      }
    }
  }

  mostrarCampoSenha(): void {
    this.mostrarSenha = true;
  }

  salvarSenha(): void {
    this.user.password = this.novaSenha;
    localStorage.setItem('userProfile', JSON.stringify(this.user));
    alert('Senha alterada com sucesso!');
    this.mostrarSenha = false;
    this.novaSenha = '';
  }

  trocarFoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        localStorage.setItem('fotoPerfil', base64);
        const img = document.getElementById('fotoPerfil') as HTMLImageElement;
        if (img) {
          img.src = base64;
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  abrirInputFoto(): void {
    const input = document.getElementById('inputFoto') as HTMLInputElement;
    if (input) {
      input.click();
    }
  }
}

