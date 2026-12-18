let elapsedSeconds = 0
let intervalId = null
const display = document.querySelector('h1')

function start() {
    if (intervalId !== null) {
        return
    }

    intervalId = setInterval(function() {
        elapsedSeconds++
        updateDisplay()
    }, 100)
}

function stop() {
    clearInterval(intervalId)
    intervalId = null
}

function reset() {
    stop()
    elapsedSeconds = 0
    updateDisplay()
}

function updateDisplay() {
    const hours = Math.floor(elapsedSeconds / 3600)
    const minutes = Math.floor((elapsedSeconds % 3600) / 60)
    const seconds = elapsedSeconds % 60

    display.textContent = [hours, minutes, seconds]
        .map(value => String(value).padStart(2, '0'))
        .join(':')
}