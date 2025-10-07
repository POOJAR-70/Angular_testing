import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UserData{
  id:number;
  name:string;
  email:string;
}

@Injectable({
  providedIn: 'root'
})
export class User {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http:HttpClient){}

  getUser():Observable<User[]>{
    return this.http.get<User[]>(this.apiUrl);
  }


  
}
