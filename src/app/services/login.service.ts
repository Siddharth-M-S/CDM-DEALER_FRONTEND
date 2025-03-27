  // import { Injectable } from '@angular/core';
  // import { HttpClient } from '@angular/common/http';
  // import { BehaviorSubject, Observable } from 'rxjs';

  // @Injectable({
  //   providedIn: 'root'  
  // })
  // export class LoginService {
  // private apiUrl = 'http://localhost:8082/api/login';
  // private userData = new BehaviorSubject<{ id: string; username: string } | null>(null);
  //   // userData: any;
  //   // userData: any;
    
    
  //   constructor(private http: HttpClient) { }

  // validate(data:any)
  // {
  //   console.log('d',data);
  //   return this.http.post(`${this.apiUrl}/validate`,data,{ responseType: 'text'})
  // }
  // setUserData(data: { id: string, username: string }) {
  //   console.log("setuserdata",data);
  //   this.userData.next(data);
  // }
  // getUserData() {
  //   return this.userData.getValue();
  // }

  // // Clear user data
  // clearUserData() {
  //   this.userData.next(null);
  // }
  // // get userData$(): Observable<{ id: string; username: string } | null> {
  // //   return this.userData.asObservable();
  // // }
  


  // }
  import { Injectable } from '@angular/core';
  import { HttpClient } from '@angular/common/http';
  import { BehaviorSubject } from 'rxjs';
  
  @Injectable({
    providedIn: 'root'
  })
  export class LoginService {
    private apiUrl = 'http://localhost:8082/api/login';
    private userData = new BehaviorSubject<{ id: string; username: string } | null>(null);
  
    constructor(private http: HttpClient) {
      const storedUserData = localStorage.getItem('userData');
      if (storedUserData) {
        this.userData.next(JSON.parse(storedUserData));
      }
    }
  
    validate(data: any) {
      console.log('d', data);
      return this.http.post(`${this.apiUrl}/validate`, data, { responseType: 'text' });
    }
  
    setUserData(data: { id: string, username: string}) {
      console.log("setUserData", data);
      this.userData.next(data);
      
      localStorage.setItem('userData', JSON.stringify(data));
    }
  
    getUserData() {
      return this.userData.getValue();
    }
  
    clearUserData() {
      this.userData.next(null);
      localStorage.removeItem('userData');  
    }
  }
  