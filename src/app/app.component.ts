import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginComponent } from "./components/login/login.component";
import { RegistrationComponent } from './components/registration/registration.component';
import { LostpassComponent } from './components/lostpass/lostpass.component';
import { MessageComponent } from "./components/message/message.component";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'loginApp';
}
