import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title = 'Home Page';

  url = "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png";

  changelogo = () => {
    if (this.url == "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/angular-icon.png") {
      this.url = "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png";
    } else {
      this.url = "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/angular-icon.png";
    }
    console.log("changing logo....");
  }
}