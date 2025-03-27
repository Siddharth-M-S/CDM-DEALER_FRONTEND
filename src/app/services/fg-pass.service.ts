import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FgPassService {

  constructor(private http:HttpClient) { }
  private apiUrl = 'http://localhost:8082/api/login/resetPassword'
  resetPassword(data:any)
  {
    console.log(data)
    return this.http.put(this.apiUrl,data,{responseType:'text'})
  }
}
