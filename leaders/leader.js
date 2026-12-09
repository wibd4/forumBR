window.BR_PROFILE = {
  nick: "Vova_Tyner",
  org: "МО",
  rank: "Полковник",
  isPowerOrg: true // true = Здравия желаю, false = Здравствуйте
};

window.buildLeaderTemplates = function(targetUser, profile) {
  const greeting = profile.isPowerOrg ? "Здравия желаю" : "Здравствуйте";
  const user = targetUser || "игрок";
  const signature = `${profile.rank} ${profile.org} ${profile.nick}`.replace(/\s+/g, ' ').trim();

  return {
    "Одобрено": `[CENTER][FONT=georgia][SIZE=5]${greeting} уважаемый ${user}.
Рассмотрев ваше заявление/жалобу выношу вердикт: [/SIZE][COLOR=rgb(0, 255, 0)][SIZE=5]Одобрено[/SIZE][/COLOR]
[SIZE=4]С уважением ${signature}[/SIZE][/FONT][/CENTER]`,

    "На рассмотрении": `[CENTER][FONT=georgia][SIZE=5]${greeting} уважаемый ${user}.
Ваше заявление/жалоба находится [/SIZE][COLOR=rgb(255, 165, 0)][SIZE=5]На рассмотрении[/SIZE][/COLOR][SIZE=5].
Ожидайте окончательного вердикта.[/SIZE]
[SIZE=4]С уважением ${signature}[/SIZE][/FONT][/CENTER]`,

    "Отказано (своя причина)": `[CENTER][FONT=georgia][SIZE=5]${greeting} уважаемый ${user}.
Рассмотрев ваше заявление/жалобу выношу вердикт: [/SIZE][COLOR=rgb(255, 0, 0)][SIZE=5]Отказано[/SIZE][/COLOR]
[COLOR=rgb(255, 255, 255)][SIZE=5]Причина: {REASON}.[/SIZE][/COLOR]
[SIZE=4]С уважением ${signature}[/SIZE][/FONT][/CENTER]`,

    "Отказано (нет /time)": `[CENTER][FONT=georgia][SIZE=5]${greeting} уважаемый ${user}.
Рассмотрев ваше заявление/жалобу выношу вердикт: [/SIZE][COLOR=rgb(255, 0, 0)][SIZE=5]Отказано[/SIZE][/COLOR]
[COLOR=rgb(255, 255, 255)][SIZE=5]Причина: На скриншотах отсутствует /time.[/SIZE][/COLOR]
[SIZE=4]С уважением ${signature}[/SIZE][/FONT][/CENTER]`,

    "Отказано (не по форме)": `[CENTER][FONT=georgia][SIZE=5]${greeting} уважаемый ${user}.
Рассмотрев ваше заявление/жалобу выношу вердикт: [/SIZE][COLOR=rgb(255, 0, 0)][SIZE=5]Отказано[/SIZE][/COLOR]
[COLOR=rgb(255, 255, 255)][SIZE=5]Причина: Заявление составлено не по форме.[/SIZE][/COLOR]
[SIZE=4]С уважением ${signature}[/SIZE][/FONT][/CENTER]`
  };
};
