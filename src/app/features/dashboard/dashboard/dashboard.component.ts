import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../../core/services/auth.service';
import { NgIf, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { HeaderComponent } from "../../../shared/components/header/header.component";

@Component({
  selector: 'app-dashboard',
  imports: [NgIf, AsyncPipe, HeaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  user$!: Observable<User | null>;
  constructor(private auth: AuthService, private router: Router) {}
  ngOnInit(): void {
    this.user$ = this.auth.user$;
  }
  logout() {
    this.auth.logout();
    this.router.navigate(['/login'])
  }
}
