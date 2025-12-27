const nextButton = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const movieList = [
    'assets/videos/gaming.mp4',
    'assets/videos/coding.mp4',
    'assets/videos/music.mp4',
    'assets/videos/travel.mp4'
];

let index = 0;
nextButton.addEventListener('click', function(){
    index += 1;
    video.src = movieList{index};
    if(index === movieList.length - 1){
        index = -1;
    }
});