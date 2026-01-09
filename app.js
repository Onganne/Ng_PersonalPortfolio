const nextButton = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const movieList = [
    'assets/videos/CodingVid.mp4',
    'assets/videos/GodotVid.mp4',
    'assets/videos/PythonVid.mp4',
    'assets/videos/RStudioVid.mp4'
];

let index = 0;
nextButton.addEventListener('click', function(){
    index += 1;
    video.src = movieList[index];
    if(index === movieList.length - 1){
        index = -1;
    }
});