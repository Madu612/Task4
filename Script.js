const songs = [
{
title: "Dreams",
artist: "Unknown Artist",
src: "songs/song1.mp3",
cover: "images/cover1.jpg"
},
{
title: "Paradise",
artist: "Unknown Artist",
src: "songs/song2.mp3",
cover: "images/cover2.jpg"
},
{
title: "Memories",
artist: "Unknown Artist",
src: "songs/song3.mp3",
cover: "images/cover3.jpg"
}
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const playlist = document.querySelectorAll("#playlist li");
const player = document.querySelector(".player");

let songIndex = 0;

// Load Song
function loadSong(index){

audio.src = songs[index].src;
cover.src = songs[index].cover;

title.textContent = songs[index].title;
artist.textContent = songs[index].artist;

playlist.forEach(item=>item.classList.remove("active"));
playlist[index].classList.add("active");

}

loadSong(songIndex);

// Play Song
function playSong(){

audio.play();

player.classList.add("playing");

playBtn.innerHTML =
'<i class="fas fa-pause"></i>';

}

// Pause Song
function pauseSong(){

audio.pause();

player.classList.remove("playing");

playBtn.innerHTML =
'<i class="fas fa-play"></i>';

}

// Play/Pause Button
playBtn.addEventListener("click",()=>{

if(audio.paused){

playSong();

}
else{

pauseSong();

}

});

// Next Song
nextBtn.addEventListener("click",()=>{

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

playSong();

});

// Previous Song
prevBtn.addEventListener("click",()=>{

songIndex--;

if(songIndex<0){

songIndex=songs.length-1;

}

loadSong(songIndex);

playSong();

});

// Update Progress
audio.addEventListener("timeupdate",()=>{

progress.max = audio.duration;

progress.value = audio.currentTime;

let min = Math.floor(audio.currentTime/60);
let sec = Math.floor(audio.currentTime%60);

if(sec<10) sec="0"+sec;

currentTime.textContent=min+":"+sec;

let dmin=Math.floor(audio.duration/60)||0;
let dsec=Math.floor(audio.duration%60)||0;

if(dsec<10) dsec="0"+dsec;

duration.textContent=dmin+":"+dsec;

});

// Seek
progress.addEventListener("input",()=>{

audio.currentTime = progress.value;

});

// Volume
volume.addEventListener("input",()=>{

audio.volume = volume.value;

});

// Auto Next
audio.addEventListener("ended",()=>{

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

playSong();

});

// Playlist Click
playlist.forEach((item,index)=>{

item.addEventListener("click",()=>{

songIndex=index;

loadSong(songIndex);

playSong();

});

});