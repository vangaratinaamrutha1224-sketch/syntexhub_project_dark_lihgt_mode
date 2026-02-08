
function toggle(){
 document.body.classList.toggle("dark");
 localStorage.setItem("mode", document.body.className);
}
window.onload=()=>{
 document.body.className=localStorage.getItem("mode")||"";
}
