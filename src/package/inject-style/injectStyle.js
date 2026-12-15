export const injectStyle=(href)=>{

const newLink=`<link rel="stylesheet" href="${href}">`
 const headTag=document.querySelector("head")

headTag.innerHTML += newLink

// console.log("headtag=>",headTag)
// console.log("newLink=>",newLink)
}