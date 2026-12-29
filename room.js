// 객실 상세 페이지: rooms.json 데이터로 같은 템플릿(room.html)을 채운다.
// 사용법: room.html?room=iris | daisy | lilac | saffron | freesia
(async function () {
  const id = new URLSearchParams(location.search).get('room') || 'iris';
  let data;
  try {
    data = await (await fetch('rooms.json')).json();
  } catch (e) {
    document.getElementById('roomTitle').textContent = '객실 정보를 불러오지 못했어요';
    return;
  }
  const room = data.rooms.find(r => r.id === id) || data.rooms[0];

  document.title = room.name + ' | 양평 블러썸 애견동반 스파 펜션';
  document.getElementById('roomTitle').innerHTML =
    room.name + ' <small>' + room.en + ' · SPA</small>';
  document.getElementById('roomSub').textContent =
    room.type + ' · ' + room.size + ' · 기준 ' + room.base + '인 / 최대 ' + room.max + '인';
  document.getElementById('roomDesc').textContent = room.desc;
  document.getElementById('roomRow').innerHTML =
    '<td>' + room.name + '(스파)</td><td>' + room.base + '인</td><td>' + room.max +
    '인</td><td>' + room.type + '</td><td>' + room.size + '</td>';
  document.getElementById('roomAmenities').innerHTML =
    room.amenities.map(a => '<li>' + a + '</li>').join('');
  document.getElementById('roomPrice').textContent = room.price;

  document.getElementById('roomTrack').innerHTML = room.images.map(src =>
    '<div class="room-slide" style="background-image:url(' + src + ')"></div>').join('');
  document.getElementById('roomThumbs').innerHTML = room.images.map((src, i) =>
    '<button class="room-thumb" style="background-image:url(' + src +
    ')" aria-label="사진 ' + (i + 1) + '"></button>').join('');
  document.getElementById('roomGallery').innerHTML = room.images.map((src, i) =>
    '<button class="gallery-item" data-index="' + i + '" aria-label="' + room.name +
    ' 객실 사진 ' + (i + 1) + ' 크게 보기"><img src="' + src + '" alt="' + room.name +
    ' 객실 사진 ' + (i + 1) + '" loading="lazy"></button>').join('');

  const plans = {
    oneroom:
      '<div class="fp fp-bed">침대룸<br><small>더블침대 1</small></div>' +
      '<div class="fp fp-kitchen">주방</div>' +
      '<div class="fp fp-bath">화장실</div>' +
      '<div class="fp fp-spa">스파/월풀</div>' +
      '<div class="fp fp-terrace">개별 바비큐 테라스</div>',
    duplex:
      '<div class="fp fp-bed">2층 침대룸<br><small>더블침대 1</small></div>' +
      '<div class="fp fp-kitchen">1층 주방</div>' +
      '<div class="fp fp-bath">화장실</div>' +
      '<div class="fp fp-spa">스파/월풀</div>' +
      '<div class="fp fp-terrace">개별 바비큐 테라스</div>'
  };
  document.getElementById('roomFloorplan').innerHTML = plans[room.floorplan] || plans.oneroom;

  document.getElementById('otherRooms').innerHTML = data.rooms
    .filter(r => r.id !== room.id)
    .map(r =>
      '<a class="room-panel" href="room.html?room=' + r.id + '" aria-label="' + r.name + ' 객실 자세히 보기">' +
      '<img src="' + r.images[0] + '" alt="' + r.name + ' 객실">' +
      '<span class="room-shade"></span>' +
      '<span class="room-info"><span class="room-en">' + r.en + '</span>' +
      '<span class="room-name">' + r.name + '</span>' +
      '<span class="room-spec"><span>' + r.type + ' · ' + r.size + '</span><br>' +
      '<span>기준 ' + r.base + '인</span> <span>/ 최대 ' + r.max + '인</span></span>' +
      '<span class="room-more"><span class="room-desc">' + r.desc + '</span>' +
      '<span class="room-price">' + r.price + '</span>' +
      '<span class="room-cta">객실 보기 <span class="room-arrow" aria-hidden="true">→</span></span>' +
      '</span></span></a>')
    .join('');

  // 객실 미리보기 라이트박스: 클릭하면 전체 화면, 화살표·스와이프·키보드로 넘기기
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCount = document.getElementById('lightboxCount');
  let lightboxIndex = 0;
  let lastFocus = null;
  function showLightbox(i) {
    lightboxIndex = (i + room.images.length) % room.images.length;
    lightboxImg.src = room.images[lightboxIndex];
    lightboxImg.alt = room.name + ' 객실 사진 ' + (lightboxIndex + 1);
    lightboxCount.textContent = (lightboxIndex + 1) + ' / ' + room.images.length;
    [lightboxIndex - 1, lightboxIndex + 1].forEach(n => {
      const pre = new Image();
      pre.src = room.images[(n + room.images.length) % room.images.length];
    });
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    showLightbox(i);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightboxClose').focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.gallery-item').forEach(btn =>
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.index))));
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => showLightbox(lightboxIndex - 1));
  document.getElementById('lightboxNext').addEventListener('click', () => showLightbox(lightboxIndex + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
    else if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
  });
  let touchX = null;
  lightbox.addEventListener('pointerdown', e => { touchX = e.clientX; });
  lightbox.addEventListener('pointerup', e => {
    if (touchX === null) return;
    const dx = e.clientX - touchX;
    touchX = null;
    if (dx <= -50) showLightbox(lightboxIndex + 1);
    else if (dx >= 50) showLightbox(lightboxIndex - 1);
  });

  // 슬라이더 초기화(script.js)는 렌더링이 끝난 뒤에 불러온다
  const s = document.createElement('script');
  s.src = 'script.js';
  document.body.appendChild(s);
})();
