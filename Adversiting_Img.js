const img=document.querySelector("img");
let images = ["img1.jpg","img2.jpg","img3.jpg"];
 let i = 0 ;
 setInterval(()=>{
 img.src = images[i];
 i++;
 if(i == images.length){
    i=0;
  }
},3000);