let input=document.getElementById('inputbox');
let buttons=document.querySelectorAll("button");
let string="";


buttons.forEach((button) =>{
    button.addEventListener("click",function(e){
       console.log(e.target.textContent);
       let value=e.target.textContent;
       
      
       if(value==="AC"){
        string="";
        input.value=string;
       }
       else if(value==="DEL"){
        string=string.slice(0,-1);
        input.value=string;
       }
        else if(value==="="){
            try{
        input.value=eval(string);
    } catch{
        input.value="Error";
        string="";
         
    }
      }
       else{
        string+=value;
         input.value=string;
       }
      
     
    });
});
