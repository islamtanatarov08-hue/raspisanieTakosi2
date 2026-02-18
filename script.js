// Подсветка сегодняшнего дня
const today = new Date().getDay();
const days = document.querySelectorAll(".day");

days.forEach(day => {
    if (parseInt(day.dataset.day) === today) {
        day.classList.add("today");
    }
});

// Расписание звонков
const lessons = [
    { number: 1, start: "08:00", end: "08:40" },
    { number: 2, start: "08:45", end: "09:25" },
    { number: 3, start: "09:35", end: "10:15" },
    { number: 4, start: "10:25", end: "11:05" },
    { number: 5, start: "11:10", end: "11:50" },
    { number: 6, start: "11:55", end: "12:35" },
    { number: 7, start: "12:40", end: "13:20" },
    { number: 8, start: "13:25", end: "14:05" }
];

const statusDiv = document.createElement("div");
statusDiv.className = "status";
document.body.insertBefore(statusDiv, document.querySelector(".schedule"));

function getMinutes(time) {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
}

function updateStatus() {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    if (today === 0 || today === 6) {
        statusDiv.innerHTML = "Сегодня выходной 😎";
        return;
    }

    let found = false;

    for (let lesson of lessons) {
        const start = getMinutes(lesson.start);
        const end = getMinutes(lesson.end);

        if (currentMinutes >= start && currentMinutes <= end) {
            const remaining = end - currentMinutes;
            statusDiv.innerHTML =
                `Сейчас ${lesson.number} урок<br>До конца: ${remaining} мин`;
            found = true;
            break;
        }
    }

    if (!found) {
        statusDiv.innerHTML = "Сейчас перемена ☕";
    }
}

updateStatus();
setInterval(updateStatus, 60000);
