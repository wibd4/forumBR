window.BR_PROFILE = {
  nick: "Vova_Tyner",
  org: "МО",
  rank: "Полковник",
  isPowerOrg: true // true = Здравия Желаю, false = Здравствуйте
};

window.buildLeaderTemplates = function(targetData, profile) {
  const greeting = profile.isPowerOrg ? "Здравия Желаю" : "Здравствуйте";

  const name = typeof targetData === "string"
    ? targetData
    : (targetData && targetData.name ? targetData.name : "игрок");
  const memberId = (targetData && typeof targetData === "object" && targetData.id)
    ? targetData.id
    : "";

  // Кликабельная ссылка на форумный профиль
  const user = memberId
    ? `[URL='https://blackrussia.online{memberId}/']${name}[/URL]`
    : name;

  const signature = `${profile.rank} ${profile.org} ${profile.nick}`.replace(/\s+/g, ' ').trim();

  return {
    "Одобрено": `[CENTER]${greeting}, уважаемый ${user}, проверив ваш рапорт выношу вердикт:
[FONT=times new roman][COLOR=rgb(0, 255, 0)]Одобрено[/COLOR]
[COLOR=rgb(255, 0, 255)]С Уважением[/COLOR] [COLOR=rgb(0, 255, 255)], ${signature}[/COLOR][/FONT][/CENTER]`,

    "На рассмотрении": `[CENTER]${greeting}, уважаемый ${user}, проверив ваш рапорт выношу вердикт:
[FONT=times new roman][COLOR=rgb(255, 165, 0)]На рассмотрении[/COLOR]
[COLOR=rgb(255, 0, 255)]С Уважением[/COLOR] [COLOR=rgb(0, 255, 255)], ${signature}[/COLOR][/FONT][/CENTER]`,

    "Отказано (своя причина)": `[CENTER]${greeting}, уважаемый ${user}, проверив ваш рапорт выношу вердикт:
[COLOR=rgb(255, 0, 0)][FONT=times new roman]Отказано
Причина: {REASON}
[/FONT][/COLOR]
[FONT=times new roman][COLOR=rgb(255, 0, 255)]С Уважением[/COLOR] , [COLOR=rgb(0, 255, 255)]${signature}[/COLOR][/FONT][/CENTER]`,

    "Отказано (нет /time)": `[CENTER]${greeting}, уважаемый ${user}, проверив ваш рапорт выношу вердикт:
[COLOR=rgb(255, 0, 0)][FONT=times new roman]Отказано
Причина: На скриншотах отсутствует /time
[/FONT][/COLOR]
[FONT=times new roman][COLOR=rgb(255, 0, 255)]С Уважением[/COLOR] , [COLOR=rgb(0, 255, 255)]${signature}[/COLOR][/FONT][/CENTER]`,

    "Отказано (не по форме)": `[CENTER]${greeting}, уважаемый ${user}, проверив ваш рапорт выношу вердикт:
[COLOR=rgb(255, 0, 0)][FONT=times new roman]Отказано
Причина: Рапорт составлен не по форме
[/FONT][/COLOR]
[FONT=times new roman][COLOR=rgb(255, 0, 255)]С Уважением[/COLOR] , [COLOR=rgb(0, 255, 255)]${signature}[/COLOR][/FONT][/CENTER]`
  };
};
