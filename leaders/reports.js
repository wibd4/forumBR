// Ежедневник
window.buildDailyTemplates = function(profile) {
  const nick = profile.nick || "Vova_Tyner";
  const org = profile.org || "МО";

  const makeDay = (dayUrl) => `1. Nick-name:${nick}
2. Организация и должность:${org}
3. Описание + Ссылка на проделанную работу (с /time):
*[URL='${dayUrl}']тык[/URL]*
4. Дата:{DATE}`;

  return {
    "Понедельник": makeDay("https://wibd4.github.io/Normalda/src/week/Monday.html"),
    "Вторник": makeDay("https://wibd4.github.io/Normalda/src/week/Tuesday.html"),
    "Среда": makeDay("https://wibd4.github.io/Normalda/src/week/Wednesday.html"),
    "Четверг": makeDay("https://wibd4.github.io/Normalda/src/week/Thursday.html"),
    "Пятница": makeDay("https://wibd4.github.io/Normalda/src/week/Friday.html"),
    "Суббота": makeDay("https://wibd4.github.io/Normalda/src/week/Saturday.html"),
    "Воскресенье": makeDay("https://wibd4.github.io/Normalda/src/week/Sunday.html")
  };
};

// Еженедельник
window.buildWeeklyTemplate = function(profile) {
  const nick = profile.nick || "Vova_Tyner";
  const org = profile.org || "МО";

  return `[CENTER][FONT=georgia][SIZE=4]1) Ваш игровой ник:${nick}
2) Лидером какой фракции вы являетесь:${org}
3) Доказательства+описание работы
[B]Понедельник[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Monday.html']тык[/URL]*
[B]Вторник[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Tuesday.html']тык[/URL]*
[B]Среда[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Wednesday.html']тык[/URL]*
[B]Четверг[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Thursday.html']тык[/URL]*
[B]Пятница[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Friday.html']тык[/URL]*
[B]Суббота[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Saturday.html']тык[/URL]*
[B]Воскресенье[/B]
*[URL='https://wibd4.github.io/Normalda/src/week/Sunday.html']тык[/URL]*
4) На сколько вы оцениваете свою работу за эту неделю от 0-10?:10
5) Какие плюсы и минусы вы заметили во фракции?:Все стабильно
6) Средний онлайн во фракции:2 страницы[/SIZE][/FONT][/CENTER]`;
};
