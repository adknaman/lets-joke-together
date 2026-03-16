async function shareScreen(){

try{

const stream = await navigator.mediaDevices.getDisplayMedia({
video:true
});

const video = document.getElementById("video");
video.srcObject = stream;

}
catch(err){
alert("Screen sharing permission denied");
}

}
