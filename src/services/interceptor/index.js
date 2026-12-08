const initialDatabase = JSON.parse(localStorage.getItem("onlineShopInitialDatabase"))

export const http={
    get:(key)=>{
     console.log("key==>",key)
     let spiliteKey = key.split("/")
    console.log("spiliteKey==>",spiliteKey)

    spiliteKey = spiliteKey.slice(1,spiliteKey.length) 
    
    const spiliteKeyValidation = spiliteKey.some((item)=> !isNaN(item))
     console.log("spiliteKeyValidation==>",spiliteKeyValidation)
     console.log("spiliteKey==>",spiliteKey)
    
    },
  post:()=>{



  }

}