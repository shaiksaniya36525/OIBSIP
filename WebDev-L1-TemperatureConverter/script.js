
const $ = (id) => document.getElementById(id);

const card = document.querySelector('.container');
const results = document.querySelector('.results');

// Build the sky, sun, clouds and snow
let scene = '<div class="sun"></div>' +
    '<div class="cloud"></div>'.repeat(3);

for (let i = 0; i < 25; i++) {
    scene += `<span class="flake" style="left:${Math.random() * 100}%;
        font-size:${10 + Math.random() * 18}px;
        animation-duration:${6 + Math.random() * 8}s;
        animation-delay:-${Math.random() * 10}s">❄</span>`;
}

document.body.insertAdjacentHTML(
    'afterbegin',
    '<div class="sky cloudy"></div>' +
    '<div class="sky sunny"></div>' +
    '<div class="sky cool"></div>' +
    `<div class="scene">${scene}</div>`
);

document.body.dataset.weather = 'cloudy';


// Temperature conversion function
function convert() {

    const rawValue = $('temperature').value.trim();
    const value = Number(rawValue);
    const unit = $('unit').value;

    let message = '';
    let c;

    // Validate temperature input
    if (rawValue === '' || !Number.isFinite(value)) {
        message = 'Please enter a valid temperature.';
    }

    // Validate selected unit
    else if (!['C', 'F', 'K'].includes(unit)) {
        message = 'Please select a valid temperature unit.';
    }

    // Convert input into Celsius
    if (!message) {

        if (unit === 'C') {
            c = value;
        }
        else if (unit === 'F') {
            c = (value - 32) * 5 / 9;
        }
        else {
            c = value - 273.15;
        }

        // Check absolute zero
        if (c < -273.15 - 1e-9) {
            message = 'That is below absolute zero. Enter a higher value.';
        }
    }

    // Display error message
    $('error').textContent = message;

    // Clear previous results if input is invalid
    if (message) {

        ['celsius', 'fahrenheit', 'kelvin'].forEach((id) => {
            $(id).textContent = '--';
        });

        document.body.dataset.weather = 'cloudy';
        return;
    }

    // Calculate all three temperature units
    const f = c * 9 / 5 + 32;
    const k = c + 273.15;

    // Display converted results
    $('celsius').textContent = `${c.toFixed(2)} °C`;
    $('fahrenheit').textContent = `${f.toFixed(2)} °F`;
    $('kelvin').textContent = `${k.toFixed(2)} K`;

    // Change weather theme based on temperature
    document.body.dataset.weather =
        c >= 28 ? 'sunny' :
        c <= 15 ? 'cool' : 'cloudy';

    // Restart result animation
    results.classList.remove('flip');

    void results.offsetWidth;

    results.classList.add('flip');
}


// Convert button event
$('convertBtn').addEventListener('click', convert);


// Allow conversion using Enter key
$('temperature').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        convert();
    }
});


// Tilt the card towards the mouse
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

    card.addEventListener('pointermove', (e) => {

        if (e.pointerType !== 'mouse') return;

        const box = card.getBoundingClientRect();

        card.style.setProperty(
            '--ry',
            `${((e.clientX - box.left) / box.width - 0.5) * 10}deg`
        );

        card.style.setProperty(
            '--rx',
            `${(0.5 - (e.clientY - box.top) / box.height) * 10}deg`
        );
    });

    card.addEventListener('pointerleave', () => {

        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');

    });
}
