const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const languages = ["Hindi","Bengali","Punjabi","Odia","Tamil","Telugu","Marathi","Malayalam","Kannada","Assamese","Gujarati","Urdu","Sanskrit","Kashmiri","Konkani","Manipuri","Nepali","Sindhi","Bodo","Dogri","Maithili","Santali","English","Korean","Japanese","Spanish","Arabic","French"];
const languageSymbols = {"Hindi":"हि","Bengali":"অ","Punjabi":"ਪ","Odia":"ଓ","Tamil":"த","Telugu":"తె","Marathi":"म","Malayalam":"മ","Kannada":"ಕ","Assamese":"অ","Gujarati":"ગુ","Urdu":"ع","Sanskrit":"ॐ","Kashmiri":"ک","Konkani":"क","Manipuri":"ম","Nepali":"ने","Sindhi":"سن","Bodo":"ब","Dogri":"ड","Maithili":"मै","Santali":"ᱥ","English":"EN","Korean":"한","Japanese":"日","Spanish":"ES","Arabic":"ع","French":"FR"};
const palettes = ["linear-gradient(135deg,#875de2,#d77bc8)","linear-gradient(135deg,#db7d8d,#784d9e)","linear-gradient(135deg,#397c9a,#6251a1)","linear-gradient(135deg,#d78c4f,#994c70)","linear-gradient(135deg,#397e75,#334c86)","linear-gradient(135deg,#9d5dba,#e18caa)","linear-gradient(135deg,#3e6eaa,#70b8bb)","linear-gradient(135deg,#bd5b72,#59448b)"];
const demoAudio = ["https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3","https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3","https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3","https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3","https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"];
// Catalogue entries are discovery examples. Demo playback is instrumental sample audio, not the named artists' recordings.
const tracks = [
 {id:1,title:"Midnight Bloom",artist:"Playora Sessions",language:"English",genre:"Chill",duration:"5:02",audio:0,art:0},
 {id:2,title:"City Lights",artist:"Playora Sessions",language:"Hindi",genre:"Pop",duration:"5:02",audio:1,art:1},
 {id:3,title:"Monsoon Letters",artist:"Playora Sessions",language:"Bengali",genre:"Romantic",duration:"5:02",audio:2,art:2},
 {id:4,title:"Golden Hour Drive",artist:"Playora Sessions",language:"Punjabi",genre:"Party",duration:"5:02",audio:3,art:3},
 {id:5,title:"Ocean Between Us",artist:"Playora Sessions",language:"Tamil",genre:"Chill",duration:"5:02",audio:4,art:4},
 {id:6,title:"Afterglow",artist:"Playora Sessions",language:"Telugu",genre:"Romantic",duration:"5:02",audio:0,art:5},
 {id:7,title:"Electric Heart",artist:"Playora Sessions",language:"Odia",genre:"Workout",duration:"5:02",audio:1,art:6},
 {id:8,title:"Soft Focus",artist:"Playora Sessions",language:"Marathi",genre:"Chill",duration:"5:02",audio:2,art:7},
 {id:9,title:"Neon Skies",artist:"Playora Sessions",language:"Korean",genre:"Pop",duration:"5:02",audio:3,art:0},
 {id:10,title:"Somewhere in Paris",artist:"Playora Sessions",language:"French",genre:"Romantic",duration:"5:02",audio:4,art:1},
 {id:11,title:"Desi Sunrise",artist:"Playora Sessions",language:"Gujarati",genre:"Pop",duration:"5:02",audio:0,art:2},
 {id:12,title:"Blue Notes",artist:"Playora Sessions",language:"English",genre:"Jazz",duration:"5:02",audio:1,art:3},
 {id:13,title:"Rain on the Window",artist:"Playora Sessions",language:"Malayalam",genre:"Chill",duration:"5:02",audio:2,art:4},
 {id:14,title:"Bassline Fever",artist:"Playora Sessions",language:"Hindi",genre:"Workout",duration:"5:02",audio:3,art:5},
 {id:15,title:"Starlit Stories",artist:"Playora Sessions",language:"Assamese",genre:"Romantic",duration:"5:02",audio:4,art:6},
 {id:16,title:"Sunday Frequency",artist:"Playora Sessions",language:"Japanese",genre:"Pop",duration:"5:02",audio:0,art:7}
];
const artists = [{"name": "Arijit Singh", "id": "4YRxDV8wJFPHPTeXepOstw", "photo": ""}, {"name": "Shreya Ghoshal", "id": "0oOet2f43PA68X5RxKobEy", "photo": ""}, {"name": "Sunidhi Chauhan", "id": "3eDT9fwXKuHWFyas9qdqB8", "photo": ""}, {"name": "Neeti Mohan", "id": "", "photo": ""}, {"name": "Shilpa Rao", "id": "", "photo": ""}, {"name": "A. R. Rahman", "id": "1mYsTxnqsietFxj1OgoGbG", "photo": ""}, {"name": "Diljit Dosanjh", "id": "2FKWNmZWDBZR4dE5KX4plR", "photo": ""}, {"name": "Pritam", "id": "1wRPtKGflJrBx9BmLsSwlU", "photo": ""}, {"name": "Shaan", "id": "", "photo": ""}, {"name": "Vishal-Shekhar", "id": "3a9qv6NLHnsVxJUtKotuW5", "photo": ""}, {"name": "Taylor Swift", "id": "06HL4z0CvFAxyc27GXpf02", "photo": ""}, {"name": "Halsey", "id": "26VFTg2z8YR0cCuwLzESi2", "photo": ""}, {"name": "Billie Eilish", "id": "6qqNVTkY8uBg9cP3Jd7DAH", "photo": ""}, {"name": "Justin Bieber", "id": "1uNFoZAHBGtllmzznpCI3s", "photo": ""}, {"name": "The Chainsmokers", "id": "69GGBxA162lTqCwzJG5jLp", "photo": ""}, {"name": "One Direction", "id": "4AK6F7OLvEQ5QYCBNiQWHq", "photo": ""}, {"name": "Harry Styles", "id": "6KImCVD70vtIoJWnq6nGn3", "photo": ""}, {"name": "ZAYN", "id": "5ZsFI1h6hIdQRw2ti0hz81", "photo": ""}, {"name": "Louis Tomlinson", "id": "57WHJIHrjOE3iAxpihhMnp", "photo": ""}, {"name": "Coldplay", "id": "4gzPQvpbY9Yg1GAdJMoFZw", "photo": ""}, {"name": "BTS", "id": "3Nrfpe0tUJi4K4DXYWgMUX", "photo": ""}, {"name": "Bruno Mars", "id": "0du5cEVh5yTK9QJze8zA0C", "photo": ""}, {"name": "Dua Lipa", "id": "6M2wZ9GZgrQXHCFfjv46we", "photo": ""}, {"name": "Adele", "id": "4dpARuHxo51G3z768sgnrY", "photo": ""}, {"name": "Zubeen Garg", "id": "", "photo": ""}, {"name": "Anupam Roy", "id": "", "photo": ""}, {"name": "Somlata Acharyya Chowdhury", "id": "", "photo": ""}, {"name": "Rabindra Sangeet", "id": "", "photo": ""}, {"name": "Ed Sheeran", "id": "6eUKZXaKkcviH0Ku9w2n3V", "photo": ""}, {"name": "Papon", "id": "", "photo": ""}, {"name": "The Weeknd", "id": "1Xyo4u8uXC1ZmMpatF05PJ", "photo": ""}, {"name": "Rito Riba", "id": "", "photo": ""}, {"name": "Lagnajita Chakraborty", "id": "", "photo": ""}, {"name": "Ritviz", "id": "", "photo": ""}, {"name": "Anuv Jain", "id": "", "photo": ""}, {"name": "Karan Aujla", "id": "", "photo": ""}, {"name": "Shashwat Sachdev", "id": "", "photo": ""}, {"name": "Vishal Mishra", "id": "", "photo": ""}, {"name": "Jubin Nautiyal", "id": "", "photo": ""}, {"name": "Atif Aslam", "id": "", "photo": ""}, {"name": "Mohit Chauhan", "id": "", "photo": ""}, {"name": "Sonu Nigam", "id": "", "photo": ""}, {"name": "KK", "id": "", "photo": ""}, {"name": "Asha Bhosle", "id": "", "photo": ""}, {"name": "Kishore Kumar", "id": "", "photo": ""}, {"name": "Lata Mangeshkar", "id": "", "photo": ""}, {"name": "Mithoon", "id": "", "photo": ""}, {"name": "Sachin-Jigar", "id": "", "photo": ""}, {"name": "Anirudh Ravichander", "id": "", "photo": ""}, {"name": "Sid Sriram", "id": "", "photo": ""}, {"name": "S. P. Balasubrahmanyam", "id": "", "photo": ""}, {"name": "Shankar Mahadevan", "id": "", "photo": ""}, {"name": "B Praak", "id": "", "photo": ""}, {"name": "Badshah", "id": "", "photo": ""}, {"name": "Yo Yo Honey Singh", "id": "", "photo": ""}, {"name": "K.K.", "id": "", "photo": ""}, {"name": "Asees Kaur", "id": "", "photo": ""}, {"name": "Jasmine Sandlas", "id": "", "photo": ""}, {"name": "Kavita Krishnamurthy", "id": "", "photo": ""}, {"name": "Hemanta Mukherjee", "id": "", "photo": ""}, {"name": "Manna Dey", "id": "", "photo": ""}, {"name": "Nachiketa Chakraborty", "id": "", "photo": ""}, {"name": "Srikanto Acharya", "id": "", "photo": ""}, {"name": "Iman Chakraborty", "id": "", "photo": ""}, {"name": "Rupam Islam", "id": "", "photo": ""}, {"name": "Anindya Chatterjee", "id": "", "photo": ""}];
const moods = [{name:"Chill & unwind",sub:"Take a breath",symbol:"☁",color:"linear-gradient(130deg,#4d6095,#3b315f)"},{name:"Love & longing",sub:"For the soft hearts",symbol:"♡",color:"linear-gradient(130deg,#a44c78,#603c69)"},{name:"Main character",sub:"Your moment starts now",symbol:"✦",color:"linear-gradient(130deg,#a66b45,#70446c)"},{name:"Full power",sub:"No skipping today",symbol:"⚡",color:"linear-gradient(130deg,#287a8b,#344c82)"}];
let currentIndex=-1, queue=[...tracks], shuffled=false, repeat=false, activeGenre="All", activeView="home", toastTimer;
let liked = new Set(JSON.parse(localStorage.getItem("playora-liked")||"[]"));
let playlists = JSON.parse(localStorage.getItem("playora-playlists")||"[]");
const audio=$("#audio");
audio.preload="auto";
audio.preload="auto";
audio.crossOrigin="anonymous";
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function save(){localStorage.setItem("playora-liked",JSON.stringify([...liked]));localStorage.setItem("playora-playlists",JSON.stringify(playlists))}
function artStyle(n){return palettes[n%palettes.length]}
function renderAlbumCard(track){return `<article class="album-card" data-track="${track.id}" tabindex="0"><div class="album-art" style="background:${artStyle(track.art)}"><span>♫</span></div><b>${track.title}</b><small>${track.language} • ${track.genre}</small></article>`}
function renderTrack(track,index){return `<div class="track-row"><span class="track-index">${String(index+1).padStart(2,"0")}</span><div class="track-thumb" style="background:${artStyle(track.art)}">♫</div><div class="track-name"><b>${track.title}</b><small>${track.artist}</small></div><span class="track-language">${track.language}</span><span class="track-duration">${track.duration}</span><button class="track-like ${liked.has(track.id)?"liked":""}" data-like="${track.id}" title="Like">${liked.has(track.id)?"♥":"♡"}</button></div>`}
function renderLanguages(target,large=false){$(target).innerHTML=languages.map((l,i)=>`<button class="language-tile" data-language="${l}"><span class="lang-symbol">${languageSymbols[l]||"♫"}</span><b>${l}</b><small>${i<22?"Indian music":"International sounds"}</small></button>`).join("")}
function renderPlaylists(){const links=$("#sidebarPlaylists"),grid=$("#playlistGrid");links.innerHTML=playlists.length?playlists.map((p,i)=>`<button data-playlist="${i}">♫ ${p.name}</button>`).join(""):'<span class="muted small">Your playlists appear here</span>';grid.innerHTML=playlists.length?playlists.map((p,i)=>`<div class="playlist-card"><div class="playlist-cover">♫</div><div><b>${p.name}</b><small>${p.tracks.length} saved ${p.tracks.length===1?"track":"tracks"}</small></div><button data-open-playlist="${i}" title="Open playlist">→</button></div>`).join(""):'<p class="muted small">No playlists yet. Create one to collect your favourite tracks.</p>'}
function renderHome(){ $("#moodCards").innerHTML=moods.map(m=>`<div class="mood-card" style="background:${m.color}" data-mood="${m.name.split(" ")[0]}"><b>${m.name}</b><span>${m.sub}</span><strong>${m.symbol}</strong></div>`).join("");$("#popularGrid").innerHTML=tracks.slice(0,5).map(renderAlbumCard).join("");$("#homeLanguages").innerHTML=languages.slice(0,6).map(l=>`<button class="language-tile" data-language="${l}"><span class="lang-symbol">${languageSymbols[l]}</span><b>${l}</b><small>Explore sounds</small></button>`).join("");$("#homeTracks").innerHTML=tracks.slice(0,6).map(renderTrack).join("")}
function renderExplore(){const genres=["All","Pop","Chill","Romantic","Party","Workout","Jazz"];$("#genreFilters").innerHTML=genres.map(g=>`<button class="filter-chip ${activeGenre===g?"active":""}" data-genre="${g}">${g}</button>`).join("");const list=activeGenre==="All"?tracks:tracks.filter(t=>t.genre===activeGenre);$("#exploreGrid").innerHTML=list.map(renderAlbumCard).join("")}
function showView(view){activeView=view;$$(".view").forEach(v=>v.classList.toggle("active",v.id===view+"View"));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="explore")renderExplore();if(view==="liked")$("#likedTracks").innerHTML=[...liked].map(id=>tracks.find(t=>t.id===id)).filter(Boolean).map(renderTrack).join("")||'<p class="muted small">You have not liked any tracks yet. Tap ♡ on a song to save it here.</p>';if(view==="playlists")renderPlaylists();if(view==="artists")renderArtists();if(view==="albums")$("#albumPageGrid").innerHTML=tracks.map(renderAlbumCard).join("");if(view==="languages")renderLanguages("#allLanguages",true);if(view==="search")$("#pageSearch").focus();window.scrollTo({top:0,behavior:"smooth"})}
function renderArtists(){
 const grid=$("#artistGrid");
 grid.innerHTML=artists.map((a,i)=>`<button class="artist-card" data-artist="${i}"><div class="artist-photo-wrap"><img class="artist-photo" data-wiki="${i}" src="https://ui-avatars.com/api/?name=${encodeURIComponent(a.name)}&background=164b55&color=e7ffff&size=240" alt="${a.name}" loading="lazy"></div><b>${a.name}</b><small>${a.id?"Open artist & popular tracks":"Search artist catalogue"}</small></button>`).join("");
 // Resolve portraits through Wikipedia search instead of assuming every artist
 // has an article whose title exactly matches their display name.
 artists.forEach((a,i)=>loadArtistPortrait(a,i));
}
async function loadArtistPortrait(artist,index){
 const img=document.querySelector(`[data-wiki="${index}"]`);
 if(!img)return;
 const terms=[artist.name, artist.name.replace(/^A\. R\. /,'A. R. '), artist.name.replace('The Chainsmokers','Chainsmokers')];
 for(const term of terms){
  try{
   const url=`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(term+' musician')}&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
   const response=await fetch(url); if(!response.ok)continue;
   const data=await response.json();
   const pages=Object.values(data.query?.pages||{});
   const page=pages.find(item=>item.thumbnail?.source);
   if(page?.thumbnail?.source){img.src=page.thumbnail.source;img.dataset.portrait='loaded';return;}
  }catch(error){}
 }
 img.dataset.portrait='fallback';
}

function openArtist(index){
 const a=artists[index];
 const cardPhoto=document.querySelector(`[data-wiki="${index}"]`);
 const photo=cardPhoto && cardPhoto.src ? cardPhoto.src : `https://ui-avatars.com/api/?name=${encodeURIComponent(a.name)}&background=164b55&color=e7ffff&size=240`;
 const query=encodeURIComponent(a.name+" top songs");
 const spotifyEmbed=a.id
   ? `<iframe class="spotify-frame" src="https://open.spotify.com/embed/artist/${a.id}?utm_source=generator&theme=0" title="${a.name} popular tracks on Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`
   : `<div class="artist-no-embed"><p>Spotify artist profile is not configured yet. Search the artist's official catalogue below.</p></div>`;
 const spotifyLink=a.id ? `https://open.spotify.com/artist/${a.id}` : `https://open.spotify.com/search/${encodeURIComponent(a.name)}`;
 const ytQuery=encodeURIComponent(a.name+" official songs");
 const lyricsQuery=encodeURIComponent(a.name+" lyrics");
 $("#artistDialogContent").innerHTML=`<div class="artist-profile"><img src="${photo}" alt="${a.name}" onerror="this.onerror=null;this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(a.name)}&background=164b55&color=e7ffff&size=240'"><div><span class="eyebrow">ARTIST CATALOGUE</span><h2>${a.name}</h2><p class="muted small">Popular songs and official releases</p></div></div>${spotifyEmbed}<div class="artist-links"><a class="ocean-link" href="${spotifyLink}" target="_blank" rel="noopener">Play on Spotify ↗</a><a class="ocean-link" href="https://music.youtube.com/search?q=${ytQuery}" target="_blank" rel="noopener">Listen on YouTube Music ↗</a><a class="ocean-link" href="https://www.musixmatch.com/search/${lyricsQuery}" target="_blank" rel="noopener">Find song lyrics ↗</a></div><p class="small muted">For full-length official recordings, use the Spotify player above or open the artist on Spotify/YouTube Music. Audio quality and playback availability are controlled by the music service and your account settings. Playback restrictions are set by each service. Lyrics open through a lyrics provider; PLAYORA does not reproduce copyrighted lyrics without permission.</p>`;
 $("#artistDialog").showModal();
}
function playTrack(id){let index=tracks.findIndex(t=>t.id===Number(id));if(index<0)return;currentIndex=index;const t=tracks[index];audio.src=demoAudio[t.audio];audio.volume=Number($("#volume").value);$("#currentTitle").textContent=t.title;$("#currentArtist").textContent=t.artist+" · "+t.language;$("#currentCover").style.background=artStyle(t.art);$("#currentLike").classList.toggle("liked",liked.has(t.id));$("#currentLike").textContent=liked.has(t.id)?"♥":"♡";$("#playBtn").textContent="Ⅱ";audio.play().then(()=>toast("Now playing: "+t.title)).catch(()=>{ $("#playBtn").textContent="▶";toast("Audio could not load. Check your connection and try again.")});}
function togglePlay(){if(!audio.src){playTrack(tracks[0].id);return}if(audio.paused){audio.play().then(()=>$("#playBtn").textContent="Ⅱ").catch(()=>toast("Unable to play this track"))}else{audio.pause();$("#playBtn").textContent="▶"}}
function nextTrack(){if(currentIndex<0){playTrack(tracks[0].id);return}let next;if(shuffled){next=Math.floor(Math.random()*tracks.length);if(tracks.length>1&&next===currentIndex)next=(next+1)%tracks.length}else next=(currentIndex+1)%tracks.length;playTrack(tracks[next].id)}
function previousTrack(){if(audio.currentTime>3){audio.currentTime=0;return}if(currentIndex<0){playTrack(tracks[0].id);return}playTrack(tracks[(currentIndex-1+tracks.length)%tracks.length].id)}
function formatTime(sec){if(!Number.isFinite(sec))return"0:00";return Math.floor(sec/60)+":"+String(Math.floor(sec%60)).padStart(2,"0")}
function toggleLike(id){id=Number(id);liked.has(id)?liked.delete(id):liked.add(id);save();$$(`[data-like="${id}"]`).forEach(b=>{b.classList.toggle("liked",liked.has(id));b.textContent=liked.has(id)?"♥":"♡"});if(currentIndex>=0&&tracks[currentIndex].id===id){$("#currentLike").classList.toggle("liked",liked.has(id));$("#currentLike").textContent=liked.has(id)?"♥":"♡"}toast(liked.has(id)?"Added to Liked Songs":"Removed from Liked Songs")}
function search(query){const q=query.trim().toLowerCase();$("#searchHeading").textContent=q?`Results for “${query}”`:"Try searching for a vibe";const found=tracks.filter(t=>[t.title,t.artist,t.language,t.genre].some(v=>v.toLowerCase().includes(q)));$("#searchResults").innerHTML=q?found.map(renderTrack).join("")||'<p class="muted small">No demo tracks found. Try a language, mood or track title.</p>':'<p class="muted small">Search by song title, artist, language or genre.</p>'}
function createPlaylist(){const name=$("#playlistName").value.trim();if(!name)return;playlists.push({name,tracks:[]});save();renderPlaylists();$("#playlistDialog").close();$("#playlistName").value="";toast("Playlist created: "+name)}
const sampleLyrics = {
  1:"City lights are fading slow\nA little room for us to grow\nTake the long way home tonight\nWe'll be alright beneath the lights",
  2:"The streets are waking up again\nA thousand stories in the rain\nFind your rhythm, find your way\nLet the music lead the day",
  3:"Rain on the window, tea getting cold\nLittle memories never grow old\nIf the sky turns grey and blue\nI'll save a quiet song for you",
  4:"Hands in the air, feet on the ground\nFeel that bass and turn around\nNo need to wait, no need to hide\nLet the good times be our guide"
};
function showLyrics(){if(currentIndex<0){toast("Play a track first to view lyrics");return}const t=tracks[currentIndex];$("#lyricsTitle").textContent=t.title;$("#lyricsArtist").textContent=t.artist+" · "+t.language;$("#lyricsText").textContent=sampleLyrics[t.id]||"Lyrics for this demo track have not been added yet. You can add your own original lyrics in script.js.";$("#lyricsSearchLink").href="https://www.musixmatch.com/search/"+encodeURIComponent(t.title+" "+t.artist);$("#lyricsDialog").showModal()}
function openQueue(){$("#queueList").innerHTML=queue.map((t,i)=>`<div class="track-row"><span class="track-index">${i+1}</span><div class="track-thumb" style="background:${artStyle(t.art)}">♫</div><div class="track-name"><b>${t.title}</b><small>${t.artist}</small></div><span class="track-duration">${t.duration}</span><button class="track-like" data-queueplay="${t.id}">▶</button></div>`).join("");$("#queueDialog").showModal()}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){showView(nav.dataset.view);$("#sidebar").classList.remove("open")}
 const jump=e.target.closest("[data-jump]");if(jump)showView(jump.dataset.jump);
 const artist=e.target.closest("[data-artist]");if(artist){openArtist(Number(artist.dataset.artist));return}
 const album=e.target.closest("[data-track]");if(album)playTrack(album.dataset.track);
 const like=e.target.closest("[data-like]");if(like)toggleLike(like.dataset.like);
 const lang=e.target.closest("[data-language]");if(lang){showView("search");$("#pageSearch").value=lang.dataset.language;search(lang.dataset.language)}
 const genre=e.target.closest("[data-genre]");if(genre){activeGenre=genre.dataset.genre;renderExplore()}
 const mood=e.target.closest("[data-mood]");if(mood){const matches=tracks.filter(t=>t.genre.toLowerCase()===mood.dataset.mood.toLowerCase()||mood.dataset.mood==="Chill");playTrack((matches[0]||tracks[0]).id)}
 const open=e.target.closest("[data-open-playlist]");if(open){const p=playlists[Number(open.dataset.openPlaylist)];toast(`${p.name} · ${p.tracks.length} tracks`)}
 const q=e.target.closest("[data-queueplay]");if(q){playTrack(q.dataset.queueplay);$("#queueDialog").close()}
});
$("#playBtn").addEventListener("click",togglePlay);$("#nextBtn").addEventListener("click",nextTrack);$("#prevBtn").addEventListener("click",previousTrack);
$("#shuffleBtn").addEventListener("click",()=>{shuffled=!shuffled;$("#shuffleBtn").style.color=shuffled?"var(--purple)":"var(--muted)";toast(shuffled?"Shuffle on":"Shuffle off")});
$("#repeatBtn").addEventListener("click",()=>{repeat=!repeat;$("#repeatBtn").style.color=repeat?"var(--purple)":"var(--muted)";toast(repeat?"Repeat on":"Repeat off")});
$("#currentLike").addEventListener("click",()=>{if(currentIndex>=0)toggleLike(tracks[currentIndex].id)});
$("#volume").addEventListener("input",e=>audio.volume=Number(e.target.value));
$("#progress").addEventListener("input",e=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(e.target.value)/100});
audio.addEventListener("timeupdate",()=>{if(Number.isFinite(audio.duration)){$("#progress").value=audio.currentTime/audio.duration*100;$("#currentTime").textContent=formatTime(audio.currentTime);$("#totalTime").textContent=formatTime(audio.duration)}});
audio.addEventListener("ended",()=>{if(repeat&&currentIndex>=0){audio.currentTime=0;audio.play()}else nextTrack()});
audio.addEventListener("play",()=>$("#playBtn").textContent="Ⅱ");audio.addEventListener("pause",()=>$("#playBtn").textContent="▶");
$("#globalSearch").addEventListener("focus",()=>showView("search"));$("#globalSearch").addEventListener("input",e=>{$("#pageSearch").value=e.target.value;search(e.target.value);showView("search")});$("#pageSearch").addEventListener("input",e=>{$("#globalSearch").value=e.target.value;search(e.target.value)});
$("#createPlaylistSide").addEventListener("click",()=>$("#playlistDialog").showModal());$("#createPlaylistMain").addEventListener("click",()=>$("#playlistDialog").showModal());$("#playlistForm").addEventListener("submit",e=>{if(e.submitter&&e.submitter.id==="savePlaylist"){e.preventDefault();createPlaylist()}});
$("#queueBtn").addEventListener("click",openQueue);$("#lyricsBtn").addEventListener("click",showLyrics);$("#aboutButton").addEventListener("click",()=>$("#aboutDialog").showModal());
$("#surpriseMe").addEventListener("click",()=>playTrack(tracks[Math.floor(Math.random()*tracks.length)].id));
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");$("#themeToggle span").textContent=document.body.classList.contains("light")?"Dark appearance":"Light appearance";localStorage.setItem("playora-theme",document.body.classList.contains("light")?"light":"dark")});
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#goBack").addEventListener("click",()=>history.back());$("#goForward").addEventListener("click",()=>history.forward());
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#globalSearch").focus()}if(e.code==="Space"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&!$("#playlistDialog").open&&!$("#queueDialog").open){e.preventDefault();togglePlay()}});
if(localStorage.getItem("playora-theme")==="light"){document.body.classList.add("light");$("#themeToggle span").textContent="Dark appearance"}
renderHome();renderPlaylists();