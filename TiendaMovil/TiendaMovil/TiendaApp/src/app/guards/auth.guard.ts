import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const isLoggedIn = localStorage.getItem('user'); // aquí validamos si existe un usuario guardado

    if (isLoggedIn) {
      return true; // permite acceder
    } else {
      this.router.navigate(['/login']); // si no está logueado → redirigir al login
      return false;
    }
  }
}