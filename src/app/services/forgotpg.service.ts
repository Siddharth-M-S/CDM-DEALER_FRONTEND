import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ForgotpgService {

  constructor(private http:HttpClient) { }
  private apiUrl='http://localhost:8082/api/login/forgotPassword';


  forgotpg(body:any)
  {
    console.log(body);
    
    return this.http.put(this.apiUrl,body,{responseType:'text'});

  }
}

