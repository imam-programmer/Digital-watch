let h1 = document.querySelector("h1");
let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");
let h4 = document.querySelector("h4");
setInterval(()=>{
    let time = new Date();

    h1.innerHTML= `${time.getMinutes()}`
    h2.innerHTML=`${time.getSeconds()}`
    h3.innerHTML=`${time.getHours()}`
},1000)


