function upDate(previewPic){
console.log("Event triggered");
document.getElementById("image").style.backgroundImage="url('"+previewPic.src+"')";
document.getElementById("image").innerHTML=previewPic.alt;
}
function undo(){
document.getElementById("image").style.backgroundImage="url('')";
document.getElementById("image").innerHTML="Hover over an image below to display here.";
}
function addTabFocus(){
console.log("Page loaded");
let images=document.querySelectorAll("img");
for(let i=0;i<images.length;i++){
console.log("Image "+i);
images[i].setAttribute("tabindex","0");
}
}