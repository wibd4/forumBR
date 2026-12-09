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
    "Понедельник": makeDay("https://github.io"),
    "Вторник": makeDay("https://github.io"),
    "Среда": makeDay("https://github.io"),
    "Четверг": makeDay("https://github.io"),
    "Пятница": makeDay("https://github.io"),
    "Суббота": makeDay("https://github.io"),
    "Воскресенье": makeDay("https://github.io")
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
*[URL='https://github.io']тык[/URL]*
[B]Вторник[/B]
*[URL='https://github.io']тык[/URL]*
[B]Среда[/B]
*[URL='https://github.io']тык[/URL]*
[B]Четверг[/B]
*[URL='https://github.io']тык[/URL]*
[B]Пятница[/B]
*[URL='https://github.io']тык[/URL]*
[B]Суббота[/B]
*[URL='https://github.io']тык[/URL]*
[B]Воскресенье[/B]
*[URL='https://github.io']тык[/URL]*
4) На сколько вы оцениваете свою работу за эту неделю от 0-10?:10
5) Какие плюсы и минусы вы заметили во фракции?:Все стабильно
6) Средний онлайн во фракции:2 страницы[/SIZE][/FONT][/CENTER]`;
};
