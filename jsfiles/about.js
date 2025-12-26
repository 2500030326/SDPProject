var tag=document.createElement("script");
tag.src="https://www.youtube.com/iframe_api";
document.body.appendChild(tag);
var klu;
function onYouTubeIframeAPIReady(){
klu=new YT.Player("player",{
    height:"360",
    width:"640",
    videoId:"660RdeA9xCQ"
});}
document.getElementById("play").onclick=()=>klu.playVideo();
document.getElementById("pause").onclick=()=>klu.pauseVideo();
document.getElementById("stop").onclick=()=>klu.stopVideo();
document.getElementById("mute").onclick=()=>klu.setVolume(0);
document.getElementById("fullvolume").onclick=()=>klu.setVolume(100);