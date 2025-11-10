function digital_clock(){
    var time=new Date()
    var hours=time.getHours().toString().padStart(2,'0')
    var minutes=time.getMinutes().toString().padStart(2,'0')
    var second=time.getSeconds().toString().padStart(2,'0')
    document.getElementById('clock').textContent=`${hours}:${minutes}:${second}`
}
setInterval(digital_clock,1000)
digital_clock()