"use strict";
// Reviewed and published weeks can link to their browser-based lectures.
const courseWeeks = Array.from({length:15}, (_, i) => ({
  week: i + 1,
  title: "",
  state: "planned",
  href: ""
}));
courseWeeks[0] = {
  week: 1,
  title: "인공지능의 원리와 기술, 그리고 미래",
  state: "published",
  href: "week-01/"
};
const list = document.getElementById("weeks");
for (const item of courseWeeks) {
  const card = document.createElement("article");
  card.className = "week " + item.state;
  const number = document.createElement("span");
  number.className = "week-number";
  number.textContent = String(item.week).padStart(2, "0") + "주차";
  card.append(number);
  if(item.title){
    const heading = document.createElement("h3");
    heading.textContent = item.title;
    card.append(heading);
  }
  if ((item.state === "published" || item.state === "review") && item.href) {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = item.state === "review" ? "검토본 열기" : "강의자료 열기";
    card.append(link);
  } else {
    const status = document.createElement("p");
    status.textContent = item.state === "review" ? "강의자료 검토 중" : "준비 예정";
    card.append(status);
  }
  list.append(card);
}
