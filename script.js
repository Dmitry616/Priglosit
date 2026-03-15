// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date('2026-06-05T17:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Button handlers
document.querySelector('.btn-map')?.addEventListener('click', function() {
    // Можно добавить ссылку на Яндекс.Карты или Google Maps
    const address = encodeURIComponent('Краснодарский край, Щербиновский р-он, с.Ейское-укрепление, ул.Садовая, д.74');
    window.open(`https://yandex.ru/maps/-/CLtNJNId`, '_blank');
});

document.querySelector('.btn-chat')?.addEventListener('click', function() {
    // Здесь можно добавить ссылку на Telegram/WhatsApp группу
    alert('https://t.me/+72xqFjFPWTlkMzk6');
    // window.open('URL_ЧАТА', '_blank');
});
