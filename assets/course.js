"use strict";
// Publish an approved week by adding its title and a relative href here.
const courseWeeks = Array.from({length:15}, (_, i) => ({
  week: i + 1,
  title: "",
  state: "planned",
  href: ""
}));
courseWeeks[0] = {
  week: 1,
  title: "인공지능의 원리와 기술, 그리고 미래",
  state: "review",
  href: ""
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
  if (item.state === "published" && item.href) {
    const link = document.createElement("a");
    link.href = item.href;
    link.textContent = "강의자료 열기";
    card.append(link);
  } else {
    const status = document.createElement("p");
    status.textContent = item.state === "review" ? "강의자료 검토 중" : "준비 예정";
    card.append(status);
  }
  list.append(card);
}
