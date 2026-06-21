/* VIDEOS DATA
   -----------
   Edit this list to add, remove, or update videos.
   Each video needs: title, description, thumbnail image path, and watch link (e.g. YouTube URL).
*/

const videos = [
    {
        title: "Dushtu Polapain - Official Music Video",
        description: "Official music video for the upbeat single 'Dushtu Polapain', filmed on location in Dhaka.",
        thumbnail: "images/videos/video1.jpg",
        link: "#"
    },
    {
        title: "Bristir Gaan - Live Acoustic Session",
        description: "An intimate acoustic performance of 'Bristir Gaan' recorded live in studio.",
        thumbnail: "images/videos/video2.jpg",
        link: "#"
    },
    {
        title: "Mone Pore - Lyric Video",
        description: "Lyric video for the nostalgic ballad 'Mone Pore', with hand-drawn visuals.",
        thumbnail: "images/videos/video3.jpg",
        link: "#"
    },
    {
        title: "Behind the Scenes: Shopno Dekhi",
        description: "A behind-the-scenes look at the making of the 'Shopno Dekhi' music video.",
        thumbnail: "images/videos/video4.jpg",
        link: "#"
    },
    {
        title: "Live at Sydney Opera House",
        description: "Highlights from Oyshee's performance at the Sydney Opera House concert.",
        thumbnail: "images/videos/video5.jpg",
        link: "#"
    },
    {
        title: "Tomar Jonno - Official Video",
        description: "The official video for the romantic single 'Tomar Jonno'.",
        thumbnail: "images/videos/video6.jpg",
        link: "#"
    }
];


/* RENDER VIDEOS INTO THE GRID */

function renderVideos(){

    const grid = document.getElementById("videos-grid");

    if(!grid) return;

    if(videos.length === 0){
        grid.innerHTML = '<p class="empty-state">No videos added yet. Check back soon!</p>';
        return;
    }

    let html = "";

    videos.forEach(video => {
        html += `
            <div class="video-card">
                <div class="video-thumb">
                    <img src="${video.thumbnail}" alt="${video.title}">
                    <div class="play-icon"></div>
                </div>
                <div class="video-info">
                    <h3>${video.title}</h3>
                    <p class="video-desc">${video.description}</p>
                    <a href="${video.link}" target="_blank" rel="noopener">Watch</a>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", renderVideos);