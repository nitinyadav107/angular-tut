import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ProfileComponent } from './profile/profile.component';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  x=0;
  decrement(){
    this.x--;
  }
  increment(){
    this.x++;
  }
  y='';
  fun(event: Event){
     this.y=(event.target as HTMLInputElement).value;
  }
   z='';
  setValue(){
    this.z=this.y
  }
}
