
let btn = document.querySelector(".btn")

btn.addEventListener("click",()=>{
    let text = document.querySelector("#text").value
    let para = document.querySelector(".para")
    let image = document.querySelector("#image")
    if(!text){
        para.style.display = "flex"

    }
    image.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`
    image.style.display = "flex"
   
})
