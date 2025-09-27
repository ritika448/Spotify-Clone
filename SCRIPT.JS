console.log("Welcome to Spotify");
//Initialize the variables
let songIndex = 0;
let audioElement = new Audio ('Song/1.mp3')
let masterPlay = document.getElementById('masterPlay');
let myProgressBar =document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongPlay = document.getElementById('masterSongPlay');

let songItems= Array.from(document.getElementsByClassName('songItem'));
let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "Song/1.mp3", coverPath: "Image/1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "Song/2.mp3", coverPath: "Image/2.jpg"},
    {songName: "DEAF KEV - Invincible [NCS Release]-320k", filePath: "Song/3.mp3", coverPath: "Image/3.jpg"},
    {songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "Song/4.mp3", coverPath: "Image/4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "Song/5.mp3", coverPath: "Image/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "Song/2.mp3", coverPath: "Image/6.jpg"},
    {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "Song/2.mp3", coverPath: "Image/7.jpg"},
    {songName: "Bhula Dena - Salam-e-Ishq", filePath: "Song/2.mp3", coverPath: "Image/8.jpg"},
    {songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "Song/2.mp3", coverPath: "Image/9.jpg"},
    {songName: "Na Jaana - Salam-e-Ishq", filePath: "Song/4.mp3", coverPath: "Image/10.jpg"},
]
songItems.forEach((element,i)=>{
    console.log(element,i);
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText= songs[i].songName; 
    
})
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
                 gif.style.opacity=1;

        masterPlay.classList.remove('fa-play-circle');
         masterPlay.classList.add('fa-pause-circle');
         gif.style.opacity=1;

    }else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
                masterPlay.classList.add('fa-play-circle');
gif.style.opacity=0;

    }
})

//Listen to Event
audioElement.addEventListener('timeupdate',()=>{
    console.log("timeupdate");
 progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
 console.log(progress);
 myProgressBar.value = progress;
 
})
myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime=myProgressBar.value*audioElement.duration/100;
})
const makeAllPlays =()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        console.log(e.target);
        makeAllPlays();
        songIndex =parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src =`Song/${songIndex+1}.mp3`;
        masterSongPlay.innerText = songs[songIndex].songName;

        audioElement.currentTime = 0;
        audioElement.play();
                 gif.style.opacity=1;

                element.classList.remove('fa-play-circle');
        element.classList.add('fa-pause-circle');

        
    })
})
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex = 0
    }else{
        songIndex+=1;
    }
    audioElement.src =`Song/${songIndex+1}.mp3`;
    masterSongPlay.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
                 gif.style.opacity=1;

                element.classList.remove('fa-play-circle');
        element.classList.add('fa-pause-circle');

})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex = 0
    }else{
        songIndex+=1;
    }
    audioElement.src =`Song/${songIndex+1}.mp3`;
    masterSongPlay.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
                 gif.style.opacity=1;

                element.classList.remove('fa-play-circle');
        element.classList.add('fa-pause-circle');

})
