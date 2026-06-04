function updateClock(){
    const now = new Date();
    let hours = now.getHours();
    const md = hours >= 12 ? "PM":"AM";
    hours = hours % 12 || 12;
    hours = hours.toString().padStart(2,0);
    const min = now.getMinutes().toString().padStart(2,0);
    const seconds = now.getSeconds().toString().padStart(2,0);
    const timeStrings = `${hours}:${min}:${seconds} ${md}`;
    document.getElementById("clock").textContent = timeStrings;
}
updateClock();
setInterval(updateClock,1000);