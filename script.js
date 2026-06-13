const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const player = document.getElementById("audioPlayer");
const upload = document.getElementById("upload");

searchBtn.addEventListener("click", searchMusic);

searchInput.addEventListener("keypress", (e)=>{
    if(e.key === "Enter"){
        searchMusic();
    }
});

async function searchMusic(){

    const query = searchInput.value.trim();

    if(!query) return;

    results.innerHTML = "<h2>Searching...</h2>";

    try{

        const response = await fetch(
            `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=20`
        );

        const data = await response.json();

        results.innerHTML = "";

        data.results.forEach(song=>{

            const card = document.createElement("div");

            card.className = "song-card";

            card.innerHTML = `
                <img src="${song.artworkUrl100}">
                <div class="info">
                    <h3>${song.trackName}</h3>
                    <p>${song.artistName}</p>
                </div>
            `;

            card.addEventListener("click", ()=>{

                if(song.previewUrl){
                    player.src = song.previewUrl;
                    player.play();
                }

            });

            results.appendChild(card);

        });

    }catch(error){

        results.innerHTML =
        "<h2>Failed to load results.</h2>";

    }

}

upload.addEventListener("change",(e)=>{

    const file = e.target.files[0];

    if(!file) return;

    const url = URL.createObjectURL(file);

    player.src = url;

    player.play();

});