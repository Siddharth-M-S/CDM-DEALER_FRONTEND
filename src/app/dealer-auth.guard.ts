import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const dealerAuthGuard: CanActivateFn = (route, state) => {
  const router=inject(Router)
  const localdata =localStorage.getItem("angular")
  if(localdata!==null){
    return true;
  }
  else{
    router.navigateByUrl("login",{replaceUrl:true});
    return false;
  }
  
};
