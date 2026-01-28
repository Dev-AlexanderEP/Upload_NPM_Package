
function getTimeNow(){
    return Date.now();
}

function getLongtimeNow( locale = 'es-ES'){
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    }
    return new Date().toLocaleDateString(locale, options);
}


module.exports = {
    getTimeNow,
    getLongtimeNow
}