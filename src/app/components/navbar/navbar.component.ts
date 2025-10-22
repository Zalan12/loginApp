import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterModule } from "@angular/router";
import { NavItem } from '../../interface/navItem';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit{
  navItems:NavItem[]=[];
  ngOnInit(): void {
    this.setupMenu();
  }
  setupMenu(){
    this.navItems=[
      {name:"Home",url:"/main",icon:'bi bi-house-fill'},
      {name:"Login",url:"/login",icon:'bi bi-arrow-right-square-fill'},
      {name:"Registration",url:"/registration",icon:'bi bi-person-circle'}

    ]
  }
}
