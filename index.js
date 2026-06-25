var s1=document.getElementById('small1')
var s2=document.getElementById('small2')
var s3=document.getElementById('small3')
var s4=document.getElementById('small4')
s1.value='*'
s2.value='*'
s3.value='*'
s4.value='*'
function generate(){
s1.value=Math.floor(Math.random()*10)
s2.value=Math.floor(Math.random()*10)
s3.value=Math.floor(Math.random()*10)
s4.value=Math.floor(Math.random()*10)
}
