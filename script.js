function next(){
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
}

function showWish(){

    let name=document.getElementById("name").value;
    if(name==="") name="Friend";

    document.getElementById("page2").classList.remove("active");
    document.getElementById("page3").classList.add("active");

    document.getElementById("wish").innerText="Dear "+name+",";

    // PLAY MUSIC
    document.getElementById("music").play();

    createColors();
}

function createColors(){

    const box=document.getElementById("colors");

    for(let i=0;i<60;i++){
        let s=document.createElement("span");

        s.style.left=Math.random()*100+"%";
        s.style.top=Math.random()*-100+"px";
        s.style.background=`hsl(${Math.random()*360},100%,50%)`;
        s.style.animationDuration=(2+Math.random()*3)+"s";

        box.appendChild(s);
    }
}

// Video modal handlers
function closeVideoModal(){
    const modal = document.getElementById('videoModal');
    const vid = document.getElementById('wishVideo');
    if(vid){ vid.pause(); vid.currentTime = 0; }
    if(modal) modal.style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function(){
    const openBtn = document.getElementById('openVideoBtn');
    const closeBtn = document.getElementById('closeVideoBtn');
    const modal = document.getElementById('videoModal');
    const vid = document.getElementById('wishVideo');

    if(openBtn){
        openBtn.addEventListener('click', function(){
            if(modal) modal.style.display = 'flex';
            if(vid){
                vid.currentTime = 0;
                // try to load metadata first then play; handle promise rejections
                try{ vid.load(); }catch(e){}
                const p = vid.play();
                if(p && p.catch){
                    p.catch(function(err){
                        // playback failed (blocked or file issue) — show helpful message and provide link
                        const errEl = document.getElementById('videoError');
                        const openLink = document.getElementById('videoOpenLink');
                        const src = (vid.querySelector('source') && vid.querySelector('source').src) || 'whatsapp_video.mp4';
                        if(openLink) openLink.href = src;
                        if(errEl) errEl.style.display = 'block';
                    });
                }
            }
        });
    }

    if(closeBtn){
        closeBtn.addEventListener('click', closeVideoModal);
    }

    if(modal){
        modal.addEventListener('click', function(e){
            if(e.target === modal) closeVideoModal();
        });
    }

    document.addEventListener('keydown', function(e){
        if(e.key === 'Escape') closeVideoModal();
    });

    // Video load/play error handling
    if(vid){
        vid.addEventListener('error', function(){
            const errEl = document.getElementById('videoError');
            const openLink = document.getElementById('videoOpenLink');
            const src = (vid.querySelector('source') && vid.querySelector('source').src) || 'whatsapp_video.mp4';
            if(openLink) openLink.href = src;
            if(errEl){
                errEl.textContent = 'Video failed to load. Please put whatsapp_video.mp4 into the project folder or update the source.';
                // append open link
                const a = document.createElement('a');
                a.href = src;
                a.target = '_blank';
                a.textContent = ' Open video';
                a.style.marginLeft = '6px';
                errEl.appendChild(a);
                errEl.style.display = 'block';
            }
        });

        // hide error when user interacts with video element again
        vid.addEventListener('play', function(){
            const errEl = document.getElementById('videoError');
            if(errEl) errEl.style.display = 'none';
        });
    }
});