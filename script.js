const countdownRoot = document.getElementById("countdown");
const countdownMessage = document.getElementById("countdown-message");

if (countdownRoot && countdownMessage) {
  const eventDateString = countdownRoot.dataset.eventDate;
  const eventDate = eventDateString ? new Date(eventDateString) : null;
  const units = {
    days: countdownRoot.querySelector('[data-unit="days"]'),
    hours: countdownRoot.querySelector('[data-unit="hours"]'),
    minutes: countdownRoot.querySelector('[data-unit="minutes"]'),
    seconds: countdownRoot.querySelector('[data-unit="seconds"]'),
  };

  const formatUnit = (value) => String(value).padStart(2, "0");

  const setUnits = ({ days, hours, minutes, seconds }) => {
    if (units.days) units.days.textContent = formatUnit(days);
    if (units.hours) units.hours.textContent = formatUnit(hours);
    if (units.minutes) units.minutes.textContent = formatUnit(minutes);
    if (units.seconds) units.seconds.textContent = formatUnit(seconds);
  };

  const setExpiredState = () => {
    setUnits({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    countdownMessage.textContent = "Праздник уже начался. Мы вас ждём!";
  };

  const updateCountdown = () => {
    if (!(eventDate instanceof Date) || Number.isNaN(eventDate.getTime())) {
      countdownMessage.textContent = "Дата события указана некорректно.";
      return;
    }

    const difference = eventDate.getTime() - Date.now();

    if (difference <= 0) {
      setExpiredState();
      return;
    }

    const totalSeconds = Math.floor(difference / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setUnits({ days, hours, minutes, seconds });
    countdownMessage.textContent = "Скоро наступит красивый праздничный вечер.";
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}
