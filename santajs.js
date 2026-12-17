
// СПИСОК ФИЛЬМОВ

const films = [
  {
    title: "Интерстеллар",
    year: 2014,
    genre: "Фантастика",
    kind: "trailer",
    label: "ТРЕЙЛЕР",
    bg: "linear-gradient(145deg,#d6a16a,#4a3d54 48%,#111b2b)",
    desc: "Научно-фантастическая драма.",
    url: "https://www.youtube.com/results?search_query=Interstellar+official+trailer"
  },

  {
    title: "Начало",
    year: 2010,
    genre: "Фантастика",
    kind: "trailer",
    label: "ТРЕЙЛЕР",
    bg: "linear-gradient(145deg,#e0a06d,#62516b 42%,#1a263c)",
    desc: "Триллер о мире сновидений.",
    url: "https://www.youtube.com/results?search_query=Inception+official+trailer"
  },

  {
    title: "Дюна",
    year: 2021,
    genre: "Фантастика",
    kind: "trailer",
    label: "ТРЕЙЛЕР",
    bg: "linear-gradient(145deg,#d89a50,#87513b 45%,#261e25)",
    desc: "Эпическая фантастика.",
    url: "https://www.youtube.com/results?search_query=Dune+2021+official+trailer"
  },

  {
    title: "Матрица",
    year: 1999,
    genre: "Фантастика",
    kind: "trailer",
    label: "ТРЕЙЛЕР",
    bg: "linear-gradient(145deg,#62a17b,#174c45 48%,#071b20)",
    desc: "Культовая фантастика.",
    url: "https://www.youtube.com/results?search_query=The+Matrix+official+trailer"
  },

  {
    title: "Синтел",
    year: 2010,
    genre: "Приключения",
    kind: "free",
    label: "СМОТРЕТЬ ЦЕЛИКОМ",
    bg: "linear-gradient(145deg,#c78c65,#6b425b 48%,#1a2034)",
    desc: "Анимационный короткометражный фильм Blender Foundation.",
    url: "https://archive.org/embed/Sintel"
  },

  {
    title: "Big Buck Bunny",
    year: 2008,
    genre: "Комедия",
    kind: "free",
    label: "СМОТРЕТЬ ЦЕЛИКОМ",
    bg: "linear-gradient(145deg,#a6c66d,#4c8b70 48%,#1c3842)",
    desc: "Короткометражный мультфильм Blender Foundation.",
    url: "https://archive.org/embed/BigBuckBunny_328"
  },

  {
    title: "Стрелок",
    year: 2007,
    genre: "Боевик",
    kind: "free",
    label: "СМОТРЕТЬ ЦЕЛИКОМ",
    bg: "linear-gradient(145deg,#c18a6c,#594a71 48%,#101b30)",
    desc: "Экспериментальная короткометражная анимация.",
    url: "https://maverikk-lordfilms.ru/film/strelok-2007/"
  }
];

let custom = [];
let mode = "all";

// СОЗДАНИЕ КАРТОЧКИ ФИЛЬМА

function card(f) {
  return `
    <article class="card"
      onclick="playFilm('${encodeURIComponent(f.title)}')">

      <div class="poster" style="--bgposter:${f.bg}">
        <span class="kind">
          ${f.label || "МОЙ ФИЛЬМ"}
        </span>

        <b>${f.title}</b>
      </div>

      <h3>${f.title}</h3>

      <div class="meta">
        ${f.year || "—"} · ${f.genre || "Без жанра"}
      </div>

      <span class="watch">
        ${f.kind === "free"
          ? "▶ Смотреть целиком"
          : f.kind === "trailer"
          ? "▶ Смотреть трейлер"
          : "＋ В коллекции"}
      </span>

    </article>
  `;
}

// ОБНОВЛЕНИЕ КАТАЛОГА

function render() {
  let q = document
    .getElementById('search')
    .value.toLowerCase();

  let list = [...films, ...custom].filter(f => {
    let matchesMode =
      mode === "all" ||
      (mode === "mine" && custom.includes(f)) ||
      (mode === "free" && f.kind === "free") ||
      (mode === "trailers" && f.kind === "trailer");

    return matchesMode &&
      f.title.toLowerCase().includes(q);
  });

  document.getElementById('grid').innerHTML =
    list.length
      ? list.map(card).join("")
      : '<div class="empty">Ничего не найдено.</div>';

  document.getElementById('listTitle').textContent = {
    all: "Фильмы и подборки",
    trailers: "Трейлеры",
    free: "Бесплатное кино",
    mine: "Мои фильмы"
  }[mode];

  document.getElementById('mine').innerHTML =
    custom.length
      ? `<div class="grid">${custom.map(card).join("")}</div>`
      : 'Пока коллекция пуста. Добавь свой фильм кнопкой вверху.';
}

// ПЕРЕКЛЮЧЕНИЕ РАЗДЕЛОВ

function showSection(m, b) {
  mode = m;

  document.querySelectorAll('.tab').forEach(x => {
    x.classList.remove('active');
  });

  b.classList.add('active');

  render();

  document.querySelector('#catalog')
    .scrollIntoView({behavior:'smooth'});
}

// ПРОСМОТР ФИЛЬМА ИЛИ ТРЕЙЛЕРА

function playFilm(encoded) {
  let f = [...films, ...custom].find(
    x => x.title === decodeURIComponent(encoded)
  );

  if (!f) return;

  let player = document.getElementById('player');

  document.getElementById('playerTitle').textContent =
    f.kind === "free"
      ? "Смотреть: " + f.title
      : "Трейлер: " + f.title;

  document.getElementById('playerDesc').textContent =
    f.desc || "Это твоя карточка фильма.";

  if (f.kind === "free") {
    player.src = f.url;
    player.style.display = "block";

  } else if (f.kind === "trailer") {
    player.style.display = "none";

    document.getElementById('playerDesc').innerHTML =
      f.desc +
      ' <a style="color:#f2b84b;font-weight:800" target="_blank" rel="noopener" href="' +
      f.url +
      '">Открыть поиск трейлера на YouTube ↗</a>';

  } else {
    player.style.display = "none";
  }

  document.querySelector('#watch')
    .scrollIntoView({behavior:'smooth'});
}

// ОКНО ДОБАВЛЕНИЯ ФИЛЬМА

function openAdd() {
  document.getElementById('addModal')
    .classList.add('open');
}

function closeAdd() {
  document.getElementById('addModal')
    .classList.remove('open');
}

// ДОБАВЛЕНИЕ СОБСТВЕННОГО ФИЛЬМА

function addMovie() {
  let title = document
    .getElementById('titleInput')
    .value.trim();

  if (!title) {
    alert('Введи название фильма');
    return;
  }

  custom.push({
    title: title,

    year: document
      .getElementById('yearInput').value,

    genre: document
      .getElementById('genreInput').value,

    kind: "custom",

    bg: "linear-gradient(145deg,#b87965,#51405f 48%,#101b2a)",

    label: "МОЙ ФИЛЬМ"
  });

  document.getElementById('titleInput').value = "";

  closeAdd();

  mode = "mine";

  document.querySelectorAll('.tab').forEach((x, i) => {
    x.classList.toggle('active', i === 3);
  });

  render();
}

// ЗАПУСК САЙТА

render();

playFilm(encodeURIComponent("Big Buck Bunny"));