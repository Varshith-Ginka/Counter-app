const countlabel= document.getElementById("countlabel");
let count=0;
const dec=document.getElementById("dec").onclick=function(){
  count--;
  countlabel.textContent=count;
}
const inc=document.getElementById("inc").onclick=function(){
  count++;
  countlabel.textContent=count;
}

const res=document.getElementById("res").onclick=function(){
  count=0;
  countlabel.textContent=count;
}