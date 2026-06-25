let d = new Date()

let dispaly = document.getElementById("display")
let datedispaly = document.getElementById("datedisplay")


let hr = d.getHours()
let min = d.getMinutes()
let sec = d.getSeconds()
let dat = d.getDay()
let e = d.getDate()
let mon = d.getMonth()
let year = d.getFullYear()

let month=["jan","feb",'mar',"apr",'may',"jun",'jul',"aug","sep","oct","nov","dec"]
let h = hr<10?"0"+hr:hr
let m = min<10?"0"+min:min
let s = sec<10?"0"+sec:sec

function update(){
    dispaly.textContent=`${h}:${m}:${sec}`
    datedispaly.textContent = `${e}-${month[mon]}-${year}`
}

setInterval(()=>{
    sec++
    if(sec==60){
        min++;
        sec = 0
    }
    if (min==60){
        hr++;
        min = 0
    }
    update()
},1000)