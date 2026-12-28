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
    '<img src="' + src + '" alt="' + room.name + ' 객실 사진 ' + (i + 1) +
    '" loading="lazy">').join('');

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
      '<article class="card"><img src="' + r.images[0] + '" alt="' + r.name + ' 객실">' +
      '<div><h3>' + r.name + ' <small>' + r.en + '</small></h3>' +
      '<p>' + r.type.replace('형', '') + ' · ' + r.size + ' · 기준 ' + r.base +
      '인 / 최대 ' + r.max + '인</p>' +
      '<p class="price">' + r.price + '</p>' +
      '<a href="room.html?room=' + r.id + '">자세히 보기 →</a></div></article>')
    .join('');

  // 슬라이더 초기화(script.js)는 렌더링이 끝난 뒤에 불러온다
  const s = document.createElement('script');
  s.src = 'script.js';
  document.body.appendChild(s);
})();
