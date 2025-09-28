const videos = [
    {
      title: "Baari Full Video Song|Bilal Saeed & Mommina",
      src: "videos/Baari Video Song.mp4"
    },
    {
      title: "Onchi Onchi Diwaaron Ko Laang Ke Ana Parhay Ga|Full Video Song|Arijit Singh",
      src: "videos/Onchi Onchi Diwaaron Ko Laang Ke Ana Parhay Ga.mp4"
    },
  ];
  
  let videoIndex = 0;
  
  const video = document.getElementById("video");
  const title = document.getElementById("title");
  const playBtn = document.getElementById("play");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const progress = document.getElementById("progress");
  const progressContainer = document.getElementById("progress-container");
  const currentTimeEl = document.getElementById("current-time");
  const durationEl = document.getElementById("duration");
  const volume = document.getElementById("volume");
  const playlist = document.getElementById("playlist");
  
  function loadVideo(videoItem) {
    title.textContent = videoItem.title;
    video.src = videoItem.src;
  }
  
  function playVideo() {
    video.play();
    playBtn.textContent = "⏸️";
  }
  
  function pauseVideo() {
    video.pause();
    playBtn.textContent = "▶️";
  }
  
  function prevVideo() {
    videoIndex = (videoIndex - 1 + videos.length) % videos.length;
    loadVideo(videos[videoIndex]);
    playVideo();
    highlightPlaylist();
  }
  
  function nextVideo() {
    videoIndex = (videoIndex + 1) % videos.length;
    loadVideo(videos[videoIndex]);
    playVideo();
    highlightPlaylist();
  }
  
  function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
  
    let mins = Math.floor(currentTime / 60);
    let secs = Math.floor(currentTime % 60);
    if (secs < 10) secs = "0" + secs;
    currentTimeEl.textContent = `${mins}:${secs}`;
  
    if (duration) {
      let dmins = Math.floor(duration / 60);
      let dsecs = Math.floor(duration % 60);
      if (dsecs < 10) dsecs = "0" + dsecs;
      durationEl.textContent = `${dmins}:${dsecs}`;
    }
  }
  
  function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = video.duration;
    video.currentTime = (clickX / width) * duration;
  }
  
  volume.addEventListener("input", () => {
    video.volume = volume.value;
  });
  
  function buildPlaylist() {
    playlist.innerHTML = "";
    videos.forEach((vid, index) => {
      const li = document.createElement("li");
      li.textContent = vid.title;
      li.addEventListener("click", () => {
        videoIndex = index;
        loadVideo(videos[videoIndex]);
        playVideo();
        highlightPlaylist();
      });
      playlist.appendChild(li);
    });
  }
  
  function highlightPlaylist() {
    [...playlist.children].forEach((li, index) => {
      li.classList.remove("active");
      if (index === videoIndex) {
        li.classList.add("active");
      }
    });
  }
  
  playBtn.addEventListener("click", () =>
    video.paused ? playVideo() : pauseVideo()
  );
  prevBtn.addEventListener("click", prevVideo);
  nextBtn.addEventListener("click", nextVideo);
  video.addEventListener("timeupdate", updateProgress);
  progressContainer.addEventListener("click", setProgress);
  video.addEventListener("ended", nextVideo); 
  
  // Init
  loadVideo(videos[videoIndex]);
  buildPlaylist();
  highlightPlaylist();
  