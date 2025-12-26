var tag=document.createElement("script");
tag.src="https://www.youtube.com/iframe_api";
document.body.appendChild(tag);
var klu;
function onYouTubeIframeAPIReady(){
klu=new YT.Player("player",{
    height:"360",
    width:"640",
    videoId:"ndBW5PXwzUg"
});}

function showGreeting(){
    const name=document.getElementById("username").value;
    const emotion=document.getElementById("emotion").value;
    let emotionMsg=
    emotion.toLowerCase()==="happy" ? "Your are so kind to donate thanks for donation":
    emotion.toLowerCase()==="good" ? "Your are great to donate thanks for donation":
    emotion.toLowerCase()==="exicited"?"Your donation Completed":
                 `Your donation Completed!`;
    const greetingText=`${name}!${emotionMsg}`;

    const messageE1=document.getElementById("greeting");
    messageE1.textContent=greetingText;
    messageE1.style.animation="fadSlide 0.8s ease forwards";
}