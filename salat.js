function updatePrayerTimes() {
    const prayerTimes = [
        { name: "Fajr", time: "05:00 AM" },
        { name: "Dhuhr", time: "01:00 PM" },
        { name: "Asr", time: "03:45 PM" },
        { name: "Maghrib", time: "06:00 PM" },
        { name: "Isha", time: "07:45 PM" }
    ];

    const now = new Date();
    let nextPrayer = null;
    let nextPrayerTime = null;

    // 1. Find the Next Prayer
    for (const prayer of prayerTimes) {
        // Create a Date object for today's prayer time
        const [time, meridian] = prayer.time.split(" ");
        let [hours, minutes] = time.split(":").map(Number);
        
        if (meridian === "PM" && hours !== 12) {
            hours += 12;
        } else if (meridian === "AM" && hours === 12) {
            hours = 0; // Midnight 12 AM is 0 hours
        }

        const currentPrayerTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);

        // Check if the prayer time is in the future
        if (currentPrayerTime > now) {
            nextPrayer = prayer.name;
            nextPrayerTime = currentPrayerTime;
            break; // Found the next prayer for today
        }
    }

    // If no prayer is found today, the next prayer is Fajr tomorrow
    if (!nextPrayer) {
        const fajrTomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 5, 0, 0);
        nextPrayer = "Fajr";
        nextPrayerTime = fajrTomorrow;
    }

    // 2. Calculate the Time Remaining
    const diff = nextPrayerTime.getTime() - now.getTime();
    
    // Time calculations for hours, minutes and seconds
    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    // Format the time string (e.g., 4h 1m 25s)
    const countdownString = `${hours}h ${minutes}m ${seconds}s`;

    // 3. Update ONLY the Next Prayer Button (as requested)
    const nextPrayerButton = document.getElementById('next-prayer-button');
    if (nextPrayerButton) {
        nextPrayerButton.textContent = `Next prayer: ${nextPrayer} in ${countdownString}`;
    }

    // OPTIONAL: Update the highlight class (light blue background)
    // Remove highlight from all rows first
    document.querySelectorAll('.prayer-row').forEach(row => {
        row.classList.remove('highlight');
    });
    // Add highlight to the next prayer row
    const nextPrayerRow = document.querySelector(`.prayer-row[data-prayer-name="${nextPrayer}"]`);
    if (nextPrayerRow) {
        nextPrayerRow.classList.add('highlight');
    }
}

// Update immediately and then every second
updatePrayerTimes();
setInterval(updatePrayerTimes, 1000);