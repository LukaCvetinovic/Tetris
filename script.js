let flag = false;
let niz_ob = [];
let trenutan_ob = [];
let ID;
let o;
let sume = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
let score = 0;
let oblici = [];
let cnt = 0;
let ociscenje_linije = 0;
let level = 1;
let sled;
let prvi_oblik = true;
let trenutna_boja;
let sled_boja;
let tezina;
let mul;


class Oblik {
    constructor(x,y) {
       if(this.constructor == Oblik) {
          throw new Error("Class is of abstract type and can't be instantiated");
       };
 
       if(this.crtaj == undefined) {
           throw new Error("getArea method must be implemented");
       };
       this.x = x;
       this.y = y;
    }

    crtaj(){
        throw new Error("crtaj method must be implemented");
    }

    rotiraj(){
        throw new Error("crtaj method must be implemented");
    }
}
 


class Dugacki extends Oblik {
 
    constructor(x, y){
      super(x,y);
      sled_boja ="#16e7ef";
    }

    crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "#16e7ef";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));
        let a= this.y-1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "#16e7ef";
        trenutan_ob.push(new ObojenoPolje(this.x , a));
        a++;
        a++;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "#16e7ef";
        trenutan_ob.push(new ObojenoPolje(this.x , a));
        a++;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "#16e7ef";
        trenutan_ob.push(new ObojenoPolje(this.x , a));
        
    }

    rotiraj(){
        cnt = (cnt+1)%2;
        let a;
        let b;
        switch (cnt){
            case 0:
                a = trenutan_ob[2].x;
                b = trenutan_ob[2].y;
                if(a<18&&!(niz_ob.some(obj => obj.x == a && obj.y == b-1)) && !(niz_ob.some(obj => obj.x == a && obj.y == b+1)) && !(niz_ob.some(obj => obj.x == a && obj.y == b+2))&&b-1>=0&&b+2<10){
                    document.getElementById("" + a + (b-1)).style.backgroundColor = "#16e7ef"; 
                    document.getElementById("" + a + (b+1)).style.backgroundColor = "#16e7ef"; 
                    document.getElementById("" + a + (b+2)).style.backgroundColor = "#16e7ef";
                    
                    document.getElementById("" + (a-1) + b).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a+1) + b).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a+2) + b).style.backgroundColor = "rgba(255, 255, 255, 0.8)";

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a,b));
                    trenutan_ob.push(new ObojenoPolje(a,b-1));
                    trenutan_ob.push(new ObojenoPolje(a,b+1));
                    trenutan_ob.push(new ObojenoPolje(a,b+2));
                }else{
                    cnt = 1;
                }

                break;
            case 1:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(a<18 &&!(niz_ob.some(obj => obj.x == a+1 && obj.y == b)) && !(niz_ob.some(obj => obj.x == a+2 && obj.y == b)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b))){
                    document.getElementById("" + a + (b-1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + a + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + a + (b+2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)";
                    
                    document.getElementById("" + (a-1) + b).style.backgroundColor = "#16e7ef"; 
                    document.getElementById("" + (a+1) + b).style.backgroundColor = "#16e7ef"; 
                    document.getElementById("" + (a+2) + b).style.backgroundColor = "#16e7ef";

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a+2,b));
                    trenutan_ob.push(new ObojenoPolje(a+1,b));
                    trenutan_ob.push(new ObojenoPolje(a,b));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                }else{
                    cnt = 0;
                }
                break;
        }
    }
}

class kvadrat extends Oblik{
    constructor(x, y){
        super(x,y);
        sled_boja ="yellow";
      }
  
      crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "yellow";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));


        let a= this.y+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "yellow";
        trenutan_ob.push(new ObojenoPolje(this.x ,a));


        let b = this.x-1;
        trenutan_ob.push(new ObojenoPolje(b, a));
        trenutan_ob.push(new ObojenoPolje(b , a-1));

      }

      rotiraj(){
        return;
      }
}

class obrnuto_z extends Oblik{
    constructor(x, y){
        super(x,y);
        sled_boja ="green";

      }
  
      crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "green";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));


        let a= this.y+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "green";
        trenutan_ob.push(new ObojenoPolje(this.x ,a));


        let b = this.x-1;
        trenutan_ob.push(new ObojenoPolje(b, a));
        trenutan_ob.push(new ObojenoPolje(b , a+1));

      }

      rotiraj(){
        cnt = (cnt+1)%2;
        let a;
        let b;
        switch (cnt){
            case 0:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a && obj.y == b-1)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1))&&b-1>=0 && b+1<10){
                    document.getElementById("" + (a-1) + (b-1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-2) + (b-1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)";
                    
                    document.getElementById("" + a + (b-1)).style.backgroundColor = "green"; 
                    document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "green"; 

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a,b-1));
                    trenutan_ob.push(new ObojenoPolje(a,b));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 1;
                    }
                }

                break;
            case 1:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a-2 && obj.y == b)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b))){
                    document.getElementById("" + a + b).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-1) + (b+2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)";
                    
                    document.getElementById("" + (a-1) + b).style.backgroundColor = "green"; 
                    document.getElementById("" + (a-2) + b).style.backgroundColor = "green"; 

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                    trenutan_ob.push(new ObojenoPolje(a-2,b));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 1;
                    }
                }
                break;
        }

        
      }
}

class z extends Oblik{
    constructor(x, y){
        super(x,y);
        sled_boja ="red";

      }
  
      crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "red";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));


        let a= this.y+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "red";
        trenutan_ob.push(new ObojenoPolje(this.x ,a));


        let b = this.x-1;
        trenutan_ob.push(new ObojenoPolje(b, a-1));
        trenutan_ob.push(new ObojenoPolje(b , a-2));
      }

      rotiraj(){
        cnt = (cnt+1)%2;
        let a;
        let b;
        switch (cnt){
            case 0:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a && obj.y == b+1)) && !(niz_ob.some(obj => obj.x == a && obj.y == b+2)) && b+2<10){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-2) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)";
                    
                    document.getElementById("" + a + (b+1)).style.backgroundColor = "red"; 
                    document.getElementById("" + (a) + (b+2)).style.backgroundColor = "red"; 

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a,b+1));
                    trenutan_ob.push(new ObojenoPolje(a,b+2));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 1;
                    }
                }

                break;
            case 1:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a-2 && obj.y == b)) && !(niz_ob.some(obj => obj.x == a && obj.y == b-1))&&b-1>=0){
                    document.getElementById("" + a + b).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)";
                    
                    document.getElementById("" + (a) + (b-1)).style.backgroundColor = "red"; 
                    document.getElementById("" + (a-2) + b).style.backgroundColor = "red"; 

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a,b-1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                    trenutan_ob.push(new ObojenoPolje(a-2,b));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 1;
                    }
                }
                break;
        }
      }
}


class t extends Oblik{
    constructor(x, y){
        super(x,y);
        sled_boja ="purple";

      }
  
      crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "purple";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));


        let a= this.y+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "purple";
        trenutan_ob.push(new ObojenoPolje(this.x ,a));
        
        a = a+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "purple";
        trenutan_ob.push(new ObojenoPolje(this.x ,a))

        let b = this.x-1;
        trenutan_ob.push(new ObojenoPolje(b, a-1));
      }


      rotiraj(){
        cnt = (cnt+1)%4;
        let a;
        let b;
        switch (cnt){
            case 0:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1)) && b+1<10){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                
                    document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "purple"; 

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-2,b));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 3;
                    }
                }

                break;
            case 1:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a+1 && obj.y == b+1))&&b+1<10){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                
                    document.getElementById("" + (a+1) + (b+1)).style.backgroundColor = "purple"; 

                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a+1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a,b+1));
                    trenutan_ob.push(new ObojenoPolje(a,b+2));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 3;
                    }
                }
                break;
                case 2:
                    a = trenutan_ob[0].x;
                    b = trenutan_ob[0].y;
                    if(!(niz_ob.some(obj => obj.x == a-1 && obj.y == b-1))&&b-1>=0){
                        document.getElementById("" + (a-2) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    
                        document.getElementById("" + (a-1) + (b-1)).style.backgroundColor = "purple"; 
    
                        trenutan_ob = [];
                        trenutan_ob.push(new ObojenoPolje(a,b));
                        trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b));
                        trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    }else{
                        if(cnt>0)cnt--;
                        else{
                            cnt = 3;
                        }
                    }
                    break;

                case 3:
                    a = trenutan_ob[0].x;
                    b = trenutan_ob[0].y;
                    if(!(niz_ob.some(obj => obj.x == a-2 && obj.y == b)) && a-2>=0){
                        document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    
                        document.getElementById("" + (a-2) + (b)).style.backgroundColor = "purple"; 
    
                        trenutan_ob = [];
                        trenutan_ob.push(new ObojenoPolje(a,b));
                        trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b));
                        trenutan_ob.push(new ObojenoPolje(a-2,b));
                    }else{
                        if(cnt>0)cnt--;
                        else{
                            cnt = 3;
                        }
                    }
                    break;
        }
      }
}


class l extends Oblik{
    constructor(x, y){
        super(x,y);
        sled_boja ="blue";

      }
  
      crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "blue";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));


        let a= this.y+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "blue";
        trenutan_ob.push(new ObojenoPolje(this.x ,a));
        
        a = a+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "blue";
        trenutan_ob.push(new ObojenoPolje(this.x ,a))

        let b = this.x-1;
        trenutan_ob.push(new ObojenoPolje(b, a-2));

      }


      rotiraj(){
        cnt = (cnt+1)%4;
        let a;
        let b;
        switch (cnt){
            case 0:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a-1 && obj.y == b))&& !(niz_ob.some(obj => obj.x == a-2 && obj.y == b)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+2)) && b+2<10){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-2) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 



                    document.getElementById("" + (a-1) + (b)).style.backgroundColor = "blue"; 
                    document.getElementById("" + (a-2) + (b)).style.backgroundColor = "blue"; 
                    document.getElementById("" + (a-1) + (b+2)).style.backgroundColor = "blue"; 



                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+2));
                    trenutan_ob.push(new ObojenoPolje(a-2,b));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 3;
                    }
                }

                break;
            case 1:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a+1 && obj.y == b+1))&& !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+2)) && b+2<10 && a+1<20){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-1) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a) + (b+2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 



                    document.getElementById("" + (a+1) + (b+1)).style.backgroundColor = "blue"; 
                    document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "blue"; 
                    document.getElementById("" + (a-1) + (b+2)).style.backgroundColor = "blue"; 



                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a+1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+2));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 3;
                    }
                }
                break;
                case 2:
                    a = trenutan_ob[0].x;
                    b = trenutan_ob[0].y;
                    if(!(niz_ob.some(obj => obj.x == a && obj.y == b+1))&& !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b-1)) && b+1<10 && b-1>=0){
                        document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-2) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-2) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
    
    
    
                        document.getElementById("" + (a) + (b+1)).style.backgroundColor = "blue"; 
                        document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "blue"; 
                        document.getElementById("" + (a-1) + (b-1)).style.backgroundColor = "blue"; 
    
                        trenutan_ob = [];
                        trenutan_ob.push(new ObojenoPolje(a,b+1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b));
                        trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    }else{
                        if(cnt>0)cnt--;
                        else{
                            cnt = 3;
                        }
                    }
                    break;

                case 3:
                    a = trenutan_ob[0].x;
                    b = trenutan_ob[0].y;
                    if(!(niz_ob.some(obj => obj.x == a && obj.y == b-1))&& !(niz_ob.some(obj => obj.x == a && obj.y == b-2)) && !(niz_ob.some(obj => obj.x == a-2 && obj.y == b-1)) && b-2>=0){
                        document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-1) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-1) + (b-2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
    
    
    
                        document.getElementById("" + (a) + (b-1)).style.backgroundColor = "blue"; 
                        document.getElementById("" + (a) + (b-2)).style.backgroundColor = "blue"; 
                        document.getElementById("" + (a-2) + (b-1)).style.backgroundColor = "blue"; 
    
                        trenutan_ob = [];
                        trenutan_ob.push(new ObojenoPolje(a,b-2));
                        trenutan_ob.push(new ObojenoPolje(a,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-2,b-1));
                    }else{
                        if(cnt>0)cnt--;
                        else{
                            cnt = 3;
                        }
                    }
                    break;
        }
      }
}


class obrnuto_l extends Oblik{
    constructor(x, y){
        super(x,y);
        sled_boja ="orange";
      }
  
      crtaj(){
        trenutan_ob = [];
        let t = document.getElementById(""+this.x+this.y);
        t.style.backgroundColor = "orange";
        trenutan_ob.push(new ObojenoPolje(this.x , this.y));


        let a= this.y+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "orange";
        trenutan_ob.push(new ObojenoPolje(this.x ,a));
        
        a = a+1;
        t = document.getElementById(""+this.x+a);
        t.style.backgroundColor = "orange";
        trenutan_ob.push(new ObojenoPolje(this.x ,a))

        let b = this.x-1;
        trenutan_ob.push(new ObojenoPolje(b, a));

      }


      rotiraj(){
        let a;
        let b;
        cnt = (cnt+1)%4;
        switch (cnt){
            case 0:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1))&& !(niz_ob.some(obj => obj.x == a-1 && obj.y == b-1)) && !(niz_ob.some(obj => obj.x == a-2 && obj.y == b+1)) && b+1<10 && b-1>=0){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-2) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-2) + (b-1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 



                    document.getElementById("" + (a-1) + (b-1)).style.backgroundColor = "orange"; 
                    document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "orange"; 
                    document.getElementById("" + (a-2) + (b+1)).style.backgroundColor = "orange"; 



                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-2,b+1));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 3;
                    }
                }

                break;
            case 1:
                a = trenutan_ob[0].x;
                b = trenutan_ob[0].y;
                if(!(niz_ob.some(obj => obj.x == a+1 && obj.y == b+1))&& !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1)) && !(niz_ob.some(obj => obj.x == a+1 && obj.y == b+2))&& b+2<10 && a+1<20){
                    document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a) + (b+2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                    document.getElementById("" + (a-1) + (b+2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 



                    document.getElementById("" + (a+1) + (b+1)).style.backgroundColor = "orange"; 
                    document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "orange"; 
                    document.getElementById("" + (a+1) + (b+2)).style.backgroundColor = "orange"; 



                    trenutan_ob = [];
                    trenutan_ob.push(new ObojenoPolje(a+1,b+1));
                    trenutan_ob.push(new ObojenoPolje(a+1,b+2));
                    trenutan_ob.push(new ObojenoPolje(a,b+1));
                    trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                }else{
                    if(cnt>0)cnt--;
                    else{
                        cnt = 3;
                    }
                }
                    break;
                case 2:
                    a = trenutan_ob[0].x;
                    b = trenutan_ob[0].y;
                    if(!(niz_ob.some(obj => obj.x == a && obj.y == b-1))&& !(niz_ob.some(obj => obj.x == a-1 && obj.y == b-1)) && !(niz_ob.some(obj => obj.x == a-1 && obj.y == b+1)) && b-1>=0 &&b+1<10 && a-1>=0){
                        document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a) + (b+1)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-2) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 



                        document.getElementById("" + (a) + (b-1)).style.backgroundColor = "orange"; 
                        document.getElementById("" + (a-1) + (b-1)).style.backgroundColor = "orange"; 
                        document.getElementById("" + (a-1) + (b+1)).style.backgroundColor = "orange"; 



                        trenutan_ob = [];
                        trenutan_ob.push(new ObojenoPolje(a,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b-1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b));
                        trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                    }else{
                        if(cnt>0)cnt--;
                        else{
                            cnt = 3;
                        }
                    }
                    break;
                case 3:
                    a = trenutan_ob[0].x;
                    b = trenutan_ob[0].y;
                    if(!(niz_ob.some(obj => obj.x == a && obj.y == b+1))&& !(niz_ob.some(obj => obj.x == a-2 && obj.y == b)) && !(niz_ob.some(obj => obj.x == a-2 && obj.y == b+1))&& b+1<10&&a-2>=0 ){
                        document.getElementById("" + (a) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-1) + (b)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 
                        document.getElementById("" + (a-1) + (b+2)).style.backgroundColor = "rgba(255, 255, 255, 0.8)"; 



                        document.getElementById("" + (a) + (b+1)).style.backgroundColor = "orange"; 
                        document.getElementById("" + (a-2) + (b)).style.backgroundColor = "orange"; 
                        document.getElementById("" + (a-2) + (b+1)).style.backgroundColor = "orange"; 



                        trenutan_ob = [];
                        trenutan_ob.push(new ObojenoPolje(a,b+1));
                        trenutan_ob.push(new ObojenoPolje(a-1,b+1));
                        trenutan_ob.push(new ObojenoPolje(a-2,b+1));
                        trenutan_ob.push(new ObojenoPolje(a-2,b));
                    }else{
                        if(cnt>0)cnt--;
                        else{
                            cnt = 3;
                        }
                    }
                    break;
        }
      }
        
      
}


class ObojenoPolje{
    constructor(x,y){
        this.x =x;
        this.y =y;
    }

    dodiruje_dno(){
        if(this.x==19)flag = true;
        niz_ob.forEach(element => {
            if(this.x == element.x-1 && this.y == element.y){
                flag = true;
                return;
            }
        });
    }
 
    spusti(){
        let a = this.x+1;
        let t = document.getElementById("" + a + this.y);
        t.style.backgroundColor = trenutna_boja;
        if(this.x>=0 && this.y>=0){
            t = document.getElementById("" + this.x + this.y);
            t.style.backgroundColor ="rgba(255, 255, 255, 0.8)";
        }
    }

    pomeri_levo(niz){
        if(this.x>=0){
            let a = this.y-1;
            let t = document.getElementById("" + this.x + a);
            t.style.backgroundColor =  document.getElementById("" +this.x + this.y).style.backgroundColor;;
            let prov = true;
            niz.forEach(element => {
                if(element.x == this.x && element.y == this.y)prov = false;            
            });
            if(this.y>=0 && prov){
                t = document.getElementById("" + this.x + this.y);
                t.style.backgroundColor ="rgba(255, 255, 255, 0.8)";
            }
        }
    }

    pomeri_desno(niz){
        if(this.x>=0){
            let a = this.y+1;
            let t = document.getElementById("" + this.x + a);
            t.style.backgroundColor =  document.getElementById("" +this.x + this.y).style.backgroundColor;;
            let prov = true;
            niz.forEach(element => {
                if(element.x == this.x && element.y == this.y)prov = false;            
            });
            if(this.y<10 && prov && this.x>=0){
                t = document.getElementById("" + this.x + this.y);
                t.style.backgroundColor ="rgba(255, 255, 255, 0.8)";
            }
        }
    }
}


function rand_oblik(){
    let slika;
    let rand1 = Math.random();
    let max = oblici.length-1;
    rand1 = Math.floor(rand1 * (max - 0 + 1)) + 0;
    switch(oblici[rand1]){
        case "0":
            
            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/Dugacki.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);

            sled = new Dugacki(0,4);
            break;
        case "1":
            

            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/kocka.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);

            sled = new kvadrat(0,4);
            break;

        case "2":
            

            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/l.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);

            sled = new l(0,4);
            break;
        case "3":
            

            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/t.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);

            sled = new t(0,4);
            break;
        case "4":
            

            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/z.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);

            sled = new z(0,4);
            break;
    
        case "5":
            

            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/Obrnuto_l.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);

            sled = new obrnuto_l(0,4);
            break;

        case "6":
            

            if(!prvi_oblik){
                document.getElementById('slika_sled').remove();
            }else{
                prvi_oblik = false;
            }
            slika = document.createElement('img');
            slika.src = "tetris-dodatno/Obrnuto_z.png";
            slika.id = 'slika_sled';
            document.getElementById("sledeci").appendChild(slika);
            sled = new obrnuto_z(0,4);
            break;
    }
    
}


function funkcija(){
    tezina = (localStorage.getItem('tezina'));
    console.log(""+tezina);
    oblici = JSON.parse(localStorage.getItem('izabrani_oblici'));
    console.log(""+oblici);
    const container = document.getElementById("container");

    for (let i = 0; i < 20; i++) {
        for(let j = 0;j<10;j++){
            const item = document.createElement("div");
            item.classList.add("item", "item-" + i + j);
            item.id = ""+i+j;
            
            container.appendChild(item);
        }
    }

    document.addEventListener("keydown" , function(event){
        if (event.key == 'ArrowUp') {
            let usl = true;
            trenutan_ob.forEach(element => {
                if(element.x < 1)usl = false;
            });
            if(usl){
                o.rotiraj();
            }
        }
        if(event.key == 'ArrowDown' ){
            trenutan_ob.forEach(element => {
                element.dodiruje_dno();
            });
            if(flag){
                let e = false;
                trenutan_ob.forEach(element => {
                    if(element.x == 0){
                        e = true;
                    }
                 })
                 if(e){
                    clearInterval(ID);
                    const ime = prompt("Igra je zavrena, unesite ime pod kojim zelite da sacuvate rezultat:");
                    localStorage.setItem('ime', ime);
                    localStorage.setItem('novi_score', score);
                    let lista_najboljih_imena =JSON.parse(localStorage.getItem('lista_im'));
                    let lista_najboljih_rezultata =JSON.parse(localStorage.getItem('lista_rez'));
                    
                    if(lista_najboljih_imena != null){
                        lista_najboljih_imena.push(ime);
                        lista_najboljih_rezultata.push(score);
                        let combined = lista_najboljih_imena.map((name, index) => [name, lista_najboljih_rezultata[index]]);
                        combined.sort((a, b) => b[1] - a[1]);
                        lista_najboljih_imena = combined.map(pair => pair[0]);
                        lista_najboljih_rezultata = combined.map(pair => pair[1]);
                    }else{
                        lista_najboljih_imena = [];
                        lista_najboljih_rezultata =[];
                        lista_najboljih_imena[0] = ime;
                        lista_najboljih_rezultata[0] = score;
                    }
                    localStorage.setItem('lista_rez' , JSON.stringify(lista_najboljih_rezultata));
                    localStorage.setItem('lista_im' , JSON.stringify(lista_najboljih_imena));
                    window.location.href = 'tetris-rezultati.html';
                }
                popunjen_red();
                trenutan_ob = [];
                o = sled;
                trenutna_boja = sled_boja;
                cnt = 0;
                o.crtaj(); 
                rand_oblik();
                flag = false;
            }else{
                let kopija = [];
                trenutan_ob.forEach(element => {
                    element.spusti();
                    kopija.push(new ObojenoPolje(element.x+1 , element.y));
        
                })
                trenutan_ob = kopija;
            }


        }

        if(event.key == 'ArrowLeft' ){
            let f = true;
            trenutan_ob.forEach(element => {
                if(element.y == 0)f = false;
                niz_ob.forEach(element2 => {
                    if(element.x == element2.x && element.y == element2.y+1)f=false;
                });
            });

            if(f){
                let kop = [];
                trenutan_ob.forEach(element => {
                    kop.push(new ObojenoPolje(element.x , element.y-1));
                    element.pomeri_levo(kop);
                })
                trenutan_ob = kop;
            }
        }

        if(event.key == 'ArrowRight'){
            let q = true;
            trenutan_ob.forEach(element => {
                if(element.y == 9)q = false;
                niz_ob.forEach(element2 => {
                    if(element.x == element2.x && element.y == element2.y- 1)q = false;
                });
            });

            if(q){
                let kop2 = [];
                trenutan_ob.forEach(element => {
                    kop2.push(new ObojenoPolje(element.x , element.y+1));
                    element.pomeri_desno(kop2);
                })
                trenutan_ob = kop2;
            }
        }

    })
    rand_oblik();
    o = sled;
    trenutna_boja = sled_boja;
    cnt = 0;
    o.crtaj();
    rand_oblik();
    flag = false;
    switch (tezina){
        case "lako":
            mul = 900;
            break;
        case "srednje":
            mul = 600;
            break;
        case "tesko":
            mul = 300
            break;
    }
    ID = setInterval(grav , mul);
}



function grav(){
    trenutan_ob.forEach(element => {
        element.dodiruje_dno();
    });
    if(flag){
        let e = false;
        trenutan_ob.forEach(element => {
            if(element.x == 0){
                e = true;
            }
            })
        if(e){
            clearInterval(ID);
            const ime = prompt("Igra je zavrena, unesite ime pod kojim zelite da sacuvate rezultat:");
            localStorage.setItem('ime', ime);
            localStorage.setItem('novi_score', score);
            let lista_najboljih_imena =JSON.parse(localStorage.getItem('lista_im'));
            let lista_najboljih_rezultata =JSON.parse(localStorage.getItem('lista_rez'));
            
            if(lista_najboljih_imena != null){
                lista_najboljih_imena.push(ime);
                lista_najboljih_rezultata.push(score);
                let combined = lista_najboljih_imena.map((name, index) => [name, lista_najboljih_rezultata[index]]);
                combined.sort((a, b) => b[1] - a[1]);
                lista_najboljih_imena = combined.map(pair => pair[0]);
                lista_najboljih_rezultata = combined.map(pair => pair[1]);
            }else{
                lista_najboljih_imena = [];
                lista_najboljih_rezultata =[];
                lista_najboljih_imena[0] = ime;
                lista_najboljih_rezultata[0] = score;
            }
            localStorage.setItem('lista_rez' , JSON.stringify(lista_najboljih_rezultata));
            localStorage.setItem('lista_im' , JSON.stringify(lista_najboljih_imena));
            window.location.href = 'tetris-rezultati.html';
        }
        popunjen_red();
        trenutan_ob = [];
        o = sled;
        trenutna_boja = sled_boja;
        cnt = 0;
        o.crtaj(); 
        rand_oblik();
        flag = false;
    }else{
        let kopija = [];
        trenutan_ob.forEach(element => {
            element.spusti();
            kopija.push(new ObojenoPolje(element.x+1 , element.y));

        })
        trenutan_ob = kopija;

    }
}



function popunjen_red(){
   let cnt2 = 0;
    trenutan_ob.forEach(element => {
        sume[element.x]++;
        niz_ob.push(element);
    });
    for(let i = 0; i < 20 ; i++){
        if(sume[i] == 10){
            let n = niz_ob.length;
            for(let j = 0 ; j < n ; j++){
                if(niz_ob[j].x == i){
                    for(let p = j ; p<n-1 ; p++){
                        niz_ob[p] = niz_ob[p+1];
                    }
                    niz_ob.splice(n-1 , 1);
                    n--;
                    j--;
                }else{
                    if(niz_ob[j].x < i){
                        niz_ob[j] = new ObojenoPolje(niz_ob[j].x+1 , niz_ob[j].y);
                    }
                }
            }


            for(let j = i ; j >= 0; j--){
                for(let p = 0 ; p < 10 ; p++){
                    let pr = false;
                    niz_ob.forEach(element => {
                        if(element.x == j && element.y == p)pr = true;
                    });
                    if(pr){
                        document.getElementById(""+ j+p).style.backgroundColor = document.getElementById(""+ (j-1)+p).style.backgroundColor;
                    }else{
                        document.getElementById(""+ j+p).style.backgroundColor = "rgba(255, 255, 255, 0.8)";
                    }
                }
            }
           
            for(let j = i ; j > 0 ; j--){
                sume[j] = sume[j-1];
            }
            sume[0]=0;
            i--;
           
           ociscenje_linije++;
           cnt2++;
        }
        let prevlvl = level;
        level = Math.floor(ociscenje_linije/5)+1;
        switch (cnt2){
            case 1:
                score+=40*level;
                break;
            case 2:
                score+=100*level;
                break;
            case 3:
                score+=300*level;
                break;
            case 4:
                score+=1200*level;
                break;
        }
        if(prevlvl != level){
            clearInterval(ID);
            ID = setInterval(grav , mul*0.6);
            mul = mul*0.6;
        }
        document.getElementById('score').textContent = 'Score: ' + score;
        document.getElementById('level').textContent = 'Level: ' + level;
    }


}