var index=0;

function changelmage(){
var
imgs=["phongngu1.jpg","phongngu2.jpg"]; 
document.getElementById('img').src=imgs[index];
index++;
if(index==3){
index=0;
}
setInterval(changelmage, 3000);
}

