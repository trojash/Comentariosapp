import { Component} from '@angular/core';
import { PostComponent } from "./pages/post-component/post-component";

@Component({
  selector: 'app-root',
  imports: [PostComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
