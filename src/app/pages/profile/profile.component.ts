import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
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
      (document.getElementById('fotoPerfil') as HTMLImageElement).src = foto;
    }
  }

  mostrarCampoSenha(): void {
    this.mostrarSenha = true;
  }

  salvarSenha(): void {
    this.user.password = this.novaSenha;
    localStorage.setItem('userProfile', JSON.stringify(this.user));
    alert('Senha alterada com sucesso!');
  }

  trocarFoto(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        localStorage.setItem('fotoPerfil', base64);
        (document.getElementById('fotoPerfil') as HTMLImageElement).src = base64;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }
}
