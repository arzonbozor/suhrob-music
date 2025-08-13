// SUHROB MUSIC — Frontend logika
const state = {
  tracks: [],        // to'liq ro'yxat
  filtered: [],      // filterlangan ro'yxat
  queue: [],         // navbat
  currentIndex: -1,  // queue ichida indeks
  audio: null
};

const els = {
  tracks: document.getElementById('tracks'),
  queue: document.getElementById('queue'),
  countBadge: document.getElementById('countBadge'),
  search: document.getElementById('search'),
  sort: document.getElementById('sort'),
  audio: document.getElementById('audio'),
  playPause: document.getElementById('playPauseBtn'),
  next: document.getElementById('nextBtn'),
  prev: document.getElementById('prevBtn'),
  seek: document.getElementById('seek'),
  currentTime: document.getElementById('currentTime'),
  totalTime: document.getElementById('totalTime'),
  nowTitle: document.getElementById('nowTitle'),
  nowArtist: document.getElementById('nowArtist'),
  volume: document.getElementById('volume'),
  clearQueue: document.getElementById('clearQueue'),
  shuffleQueue: document.getElementById('shuffleQueue'),
  downloadBtn: document.getElementById('downloadBtn'),
  year: document.getElementById('year')
};

els.year.textContent = new Date().getFullYear();

async function loadTracks(){
  try {
    const res = await fetch('songs.json?cache=' + Date.now());
    const list = await res.json();
    // Agar duration = 0 bo'lsa, keyinroq metadata yuklanganda aniqlaymiz
    state.tracks = list.map(x => ({...x}));
    state.filtered = [...state.tracks];
    renderTracks();
    updateCount();
  } catch (e){
    console.error('songs.json yuklab bo'lmadi', e);
    els.tracks.innerHTML = '<li class="track">songs.json topilmadi. Admin sahifasini ko'ring.</li>';
  }
}

function updateCount(){
  els.countBadge.textContent = state.filtered.length + ' ta trek';
}

function renderTracks(){
  els.tracks.innerHTML = '';
  state.filtered.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'track';
    const img = document.createElement('img');
    img.className = 'cover';
    img.src = t.cover || 'assets/logo.svg';
    img.alt = t.title;
    const meta = document.createElement('div');
    meta.className = 'meta';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = t.title;
    const artist = document.createElement('div');
    artist.className = 'artist';
    artist.textContent = t.artist || '';
    meta.appendChild(title);
    meta.appendChild(artist);

    const actions = document.createElement('div');
    actions.className = 'actions';
    const playBtn = document.createElement('button');
    playBtn.className = 'btn';
    playBtn.textContent = 'Tinglash';
    playBtn.onclick = () => enqueueAndPlay(t);
    const addBtn = document.createElement('button');
    addBtn.className = 'icon';
    addBtn.textContent = '+';
    addBtn.title = 'Playlistga qo‘shish';
    addBtn.onclick = () => enqueue(t);
    const dl = document.createElement('a');
    dl.className = 'icon';
    dl.textContent = '⬇';
    dl.href = t.url;
    dl.download = '';
    dl.title = 'Yuklab olish';
    actions.appendChild(playBtn);
    actions.appendChild(addBtn);
    actions.appendChild(dl);

    li.appendChild(img);
    li.appendChild(meta);
    li.appendChild(actions);
    els.tracks.appendChild(li);
  });
}

function sortTracks(mode){
  const keyers = {
    newest: (a,b) => 0, // JSON tartibini saqlash (yangi yuqorida)
    title: (a,b) => a.title.localeCompare(b.title),
    artist: (a,b) => (a.artist||'').localeCompare(b.artist||''),
    duration: (a,b) => (b.duration||0) - (a.duration||0)
  };
  if(mode === 'newest'){
    state.filtered = [...state.filtered]; // tartibni o'zgartirmaymiz
  }else{
    state.filtered.sort(keyers[mode]);
  }
  renderTracks();
}

function searchTracks(q){
  const s = q.trim().toLowerCase();
  state.filtered = state.tracks.filter(t =>
    t.title.toLowerCase().includes(s) ||
    (t.artist||'').toLowerCase().includes(s)
  );
  sortTracks(els.sort.value);
  updateCount();
}

function enqueue(track){
  state.queue.push(track);
  renderQueue();
}

function enqueueAndPlay(track){
  enqueue(track);
  // Agar birinchi qo'shilgan bo'lsa, o'shani ijro et
  if(state.queue.length === 1){
    playAtIndex(0);
  }
}

function renderQueue(){
  els.queue.innerHTML = '';
  state.queue.forEach((t, idx) => {
    const li = document.createElement('li');
    li.className = 'queue-item';
    const meta = document.createElement('div');
    meta.className = 'meta';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = t.title;
    const artist = document.createElement('div');
    artist.className = 'artist';
    artist.textContent = t.artist||'';
    meta.appendChild(title);
    meta.appendChild(artist);
    const actions = document.createElement('div');
    actions.className = 'actions';
    const playBtn = document.createElement('button');
    playBtn.className = 'icon';
    playBtn.textContent = '▶';
    playBtn.title = 'Shuni o‘ynatish';
    playBtn.onclick = () => playAtIndex(idx);
    const delBtn = document.createElement('button');
    delBtn.className = 'icon';
    delBtn.textContent = '✕';
    delBtn.title = 'O‘chirish';
    delBtn.onclick = () => { state.queue.splice(idx,1); renderQueue(); };
    actions.appendChild(playBtn);
    actions.appendChild(delBtn);
    li.appendChild(meta);
    li.appendChild(actions);
    els.queue.appendChild(li);
  });
}

function playAtIndex(i){
  if(i < 0 || i >= state.queue.length) return;
  state.currentIndex = i;
  const t = state.queue[i];
  els.audio.src = t.url;
  els.nowTitle.textContent = t.title;
  els.nowArtist.textContent = t.artist || '';
  els.playPause.textContent = '⏸';
  els.audio.play();
  els.downloadBtn.onclick = () => {
    const a = document.createElement('a');
    a.href = t.url;
    a.download = '';
    a.click();
  };
}

function playPause(){
  if(els.audio.paused){
    els.audio.play();
    els.playPause.textContent = '⏸';
  }else{
    els.audio.pause();
    els.playPause.textContent = '▶️';
  }
}

function next(){
  if(state.currentIndex < state.queue.length - 1){
    playAtIndex(state.currentIndex + 1);
  }else{
    // loop boshiga
    playAtIndex(0);
  }
}

function prev(){
  if(state.currentIndex > 0){
    playAtIndex(state.currentIndex - 1);
  }else{
    playAtIndex(state.queue.length - 1);
  }
}

function formatTime(sec){
  sec = Math.max(0, Math.floor(sec||0));
  const m = Math.floor(sec/60);
  const s = sec % 60;
  return m + ':' + (s<10?'0':'') + s;
}

function attachPlayerEvents(){
  els.playPause.addEventListener('click', playPause);
  els.next.addEventListener('click', next);
  els.prev.addEventListener('click', prev);
  els.audio.addEventListener('timeupdate', () => {
    const cur = els.audio.currentTime || 0;
    const dur = els.audio.duration || 0;
    els.currentTime.textContent = formatTime(cur);
    els.totalTime.textContent = isFinite(dur) ? formatTime(dur) : '0:00';
    els.seek.value = dur ? (cur/dur)*100 : 0;
  });
  els.seek.addEventListener('input', e => {
    const dur = els.audio.duration || 0;
    els.audio.currentTime = (e.target.value/100) * dur;
  });
  els.audio.addEventListener('ended', next);
  els.volume.addEventListener('input', e => els.audio.volume = +e.target.value);
}

function attachUIEvents(){
  els.search.addEventListener('input', e => searchTracks(e.target.value));
  els.sort.addEventListener('change', e => sortTracks(e.target.value));
  els.clearQueue.addEventListener('click', () => { state.queue = []; renderQueue(); });
  els.shuffleQueue.addEventListener('click', () => {
    for(let i=state.queue.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [state.queue[i], state.queue[j]] = [state.queue[j], state.queue[i]];
    }
    renderQueue();
  });
}

async function fillDurations(){
  // Duration = 0 bo'lganlar uchun metadata o'qishga harakat qilamiz
  for(const t of state.tracks){
    if(!t.duration){
      try{
        const a = new Audio();
        a.src = t.url;
        await a.play().catch(()=>{});
        await new Promise(r => a.addEventListener('loadedmetadata', r, {once:true}));
        t.duration = Math.round(a.duration);
        a.pause();
        a.src = '';
      }catch(_){/* pass */}
    }
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  attachPlayerEvents();
  attachUIEvents();
  await loadTracks();
  fillDurations(); // fon rejimida
});
