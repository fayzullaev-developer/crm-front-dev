export function timeAgo(date) {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60 && seconds >= 0) return "hozirgina";

    if (minutes < 60) return `${minutes} daqiqa oldin`;

    if (hours < 24) return `${hours} soat oldin`;

    if (days < 30) {
        return `${days} kun oldin`;
    } else {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    }
}