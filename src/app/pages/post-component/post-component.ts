import { Component, inject } from '@angular/core';
import { PostService } from '../../services/post';
import { PostModel } from '../../models/post';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post-component.html',
  styleUrl: './post-component.css',
})
export class PostComponent {
  
  private servicePost = inject(PostService);

  posts: PostModel[] = [];

  //array para el filtro
  filtroPost: PostModel[] = [];
//almacenar palabra en una cadena 
  buscarPorText: string = '';

  ngOnInit(): void{
  
    this.servicePost.getPost().subscribe({
      next: (data) =>{
        this.posts = data;
        this.filtroPost = data;
        console.log(data);
      },
    })
  }

  filtroPosts(): void {

    const buscar = this.buscarPorText.toLowerCase();
    this.filtroPost = this.posts.filter(post1 =>
      post1.name.toLowerCase().includes(buscar) ||
      post1.email.toLowerCase().includes(buscar) ||
      post1.body.toLowerCase().includes(buscar)
    );
  }

  
  LimpiarText(): void {

    this.buscarPorText = '';

    this.filtroPost = this.posts;
  }

}
