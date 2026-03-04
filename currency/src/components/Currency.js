import { useState,useEffect } from "react"
 function useCurrency(base){
    const[rate,setRate] = useState({});
    

   
    useEffect(()=>{
        async function fetchData() {
            try{
           const res =await fetch( `https://api.exchangerate-api.com/v4/latest/${base}`);
           const data = await res.json();
               setRate(data.rates);
             
                
        }catch(error){
         console.log("not found",error)
        }
    }
        if(base){
     fetchData();

        }
        

    },[base]);
        return rate;
        
 
   

}

export default useCurrency