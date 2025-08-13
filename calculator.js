num1 =document.getElementById("num1")
num2 =document.getElementById("num2")
result =document.getElementById("result")

addition =document.getElementById("add")
subtration =document.getElementById("sub")
multipeation =document.getElementById("mul")
divide =document.getElementById("div")

calculatore ={

    addition: function(n1 , n2){
        return n1 + n2;
    },

    subtration: function(){
        return this.n1 - this.n2;
    },

    multipeation: function(n1,n2){
        return n1 * n2;
    },

    divide: function(){
        if(this.n2==0){
            return "Not Divide"
        }else{
        return this.n1 / this.n2;
    }
    }

    
}

addition.addEventListener('click', ()=>{
    n1= Number(num1.value)
    n2 = Number(num2.value)

    res =calculatore.addition(n1,n2)
    result.innerHTML=res

})

subtration.addEventListener('click', ()=>{

    calculatore.n1= Number(num1.value)
    calculatore.n2= Number(num2.value)

    res =calculatore.subtration()
    result.innerHTML=res

})

multipeation.addEventListener('click', ()=>{
   
     n1= Number(num1.value)
    n2 = Number(num2.value)

    res =calculatore.multipeation(n1,n2)
    result.innerHTML=res

})

divide.addEventListener('click', ()=>{
  
    calculatore.n1= Number(num1.value)
    calculatore.n2= Number(num2.value)

    res =calculatore.divide()
    result.innerHTML=res


})



    


