export function formatDate(iso) {
    if (!iso) return '';

    const [y, m, d] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat('fr-CA', { dateStyle: 'long' })
        .format(new Date(y, m - 1, d));
}

export function formatTime(valeur) {
    if (!valeur) return '';

    const [h, m] = valeur.split(":");
    return `${parseInt(h, 10)}h${m}`;
}
