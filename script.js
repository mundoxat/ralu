const audio = document.getElementById('myAudio');
        const modal = document.getElementById('musicModal');
        const cdImage = document.getElementById('cdThumb');
        const mainPlayBtn = document.getElementById('mainPlayBtn');

        const songs = [{ 
            title: "Печать Небес", 
            artist: "Soli", 
            url: "https://muzuu.net/uploads/music/2026/04/Soli_Pechat_nebes.mp3?rlkey=5vsm20mq2cf346m5vvgojurbv&st=e76umruv&dl=1", 
            cover: "https://xatimg.com/image/ineRG2Q24boo.png" 
        }];

        audio.src = songs[0].url;

        
        function iniciarMusica() {
            audio.play().then(() => {
                updateUI(true);
                document.body.removeEventListener('click', iniciarMusica);
            }).catch(e => console.log("Esperando clic..."));
        }
        document.body.addEventListener('click', iniciarMusica);

        function togglePlaylist(e) {
            e.stopPropagation();
            modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
        }

        function togglePlay() {
            if (audio.paused) { audio.play(); updateUI(true); } 
            else { audio.pause(); updateUI(false); }
        }

        function updateUI(isPlaying) {
            mainPlayBtn.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
            cdImage.style.animationPlayState = isPlaying ? 'running' : 'paused';
        }

      
        function createStar() {
            const star = document.createElement('div');
            star.classList.add('star-float');
            star.innerHTML = '✶'; 
            star.style.left = Math.random() * 100 + "vw";
            star.style.top = (Math.random() * 50 + 50) + "vh"; // Inician de la mitad para abajo
            star.style.animationDuration = Math.random() * 3 + 3 + "s"; 
            star.style.fontSize = Math.random() * 15 + 10 + "px";
            document.body.appendChild(star);
            setTimeout(() => star.remove(), 5000);
        }

        setInterval(createStar, 200);
        document.addEventListener('contextmenu', e => e.preventDefault());
							
document.onkeydown = function (e) {
							
if(e.keyCode == 123) {
return false;
}
							
if(e.ctrlKey && e.shiftKey && e.keyCode == 73){
return false;
}
							
if(e.ctrlKey && e.shiftKey && e.keyCode == 74) {
return false;
}
							
if(e.ctrlKey && e.keyCode == 85) {
return false;
}
}