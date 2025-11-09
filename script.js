const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// Set your target date (New Year)
const targetDate = new Date("Jan 1, 2026 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const gap = targetDate - now;

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const d = Math.floor(gap / day);
  const h = Math.floor((gap % day) / hour);
  const m = Math.floor((gap % hour) / minute);
  const s = Math.floor((gap % minute) / second);

  daysEl.innerText = d < 10 ? "0" + d : d;
  hoursEl.innerText = h < 10 ? "0" + h : h;
  minutesEl.innerText = m < 10 ? "0" + m : m;
  secondsEl.innerText = s < 10 ? "0" + s : s;

  if (gap < 0) {
    clearInterval(timer);
    document.querySelector(".countdown-container").innerHTML =
      "<h2>🎉 Time’s Up! Happy New Year! 🎆</h2>";
  }
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();
