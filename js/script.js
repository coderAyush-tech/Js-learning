function changeColor() {
 document.getElementById("myheading").style.color= "green";
 document.getElementsByClassName("btn")[0].style.backgroundColor= "blue";
 document.getElementsByClassName("btn")[1].style.backgroundColor= "red";
 
 document.getElementsByClassName("btn")[2].style.backgroundColor= "green";
 document.getElementsByClassName("btn")[3].style.backgroundColor= "yellow";

 document.getElementsByTagName("div")[0].style.fontSize= "30px";
 document.getElementsByTagName("div")[1].style.fontSize= "40px";


}
function Lo() {
    let heading = document.getElementById("myheading");
    heading.innerText = heading.innerText.toUpperCase();    

}

