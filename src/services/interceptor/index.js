import { idGenerator } from "../../package/idGenerator.js"

const initialDatabase = JSON.parse(localStorage.getItem("onlineShopInitialDatabase"))

const spliteEndPointFn=(endPoint)=>{
  let spliteEndPoint=endPoint.split("/")
  spliteEndPoint=spliteEndPoint.slice(1,spliteEndPoint.length)
  return spliteEndPoint
}
export const http={
    get:(key)=>{
   
      let source = null
      let spliteKey =spliteEndPointFn(key)

      const spliteKeyValidation = spliteKey.some((item)=> !isNaN(item))
      if (spliteKeyValidation){

        const newEndPoint=spliteKey[0]
        const id=Number(spliteKey[1])

        let data=initialDatabase[newEndPoint]
        data= data.find(user => user.id ===id)
        source=data
        return data

      }else{

        const newEndPoint=spliteKey[0]
        let data=initialDatabase[newEndPoint]
        source=data  

      }
      return source

    },
  post:(endPoint,data)=>{

        let spliteEndPoint = spliteEndPointFn(endPoint)[0]

        const selectData=initialDatabase[spliteEndPoint]
        console.log("data in post==>",data)
        
        selectData.push({...data,id:idGenerator(selectData)})
        initialDatabase[spliteEndPoint]=selectData
        localStorage.setItem("onlineShopInitialDatabase",JSON.stringify(initialDatabase))

        console.log("spliteEndPoint==>",spliteEndPoint)
        console.log("selectData==>",selectData)
  }

} 