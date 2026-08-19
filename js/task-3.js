

function formatTime(minutes) {

    const hoursTotal = Math.floor(minutes / 60);
    const minutesTotal = minutes % 60;

    const leadZeroHours = `${hoursTotal}`.padStart(2, "0");
    const leadZeroMinutes = `${minutesTotal}`.padStart(2, "0");
    
    console.log(`${leadZeroHours} : ${leadZeroMinutes}`)

}

formatTime(150)
formatTime(68)