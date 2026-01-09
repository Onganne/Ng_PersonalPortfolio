const nextButton = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');
const cursorFollower = document.querySelector('.cursor-follower');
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

// Add an event listener to the entire document for mouse movement
document.addEventListener('mousemove', (e) => {
    // Update the position of the custom object
    // e.clientX and e.clientY provide the mouse coordinates relative to the browser window
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});