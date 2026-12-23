export function formatDate(iso) {
    if (!iso) return '';

    const [y, m, d] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat('fr-CA', { dateStyle: 'long' })
        .format(new Date(y, m - 1, d));
}

export function getHourInt(valeur) {
    if (!valeur) return null;

    const [h] = valeur.split(":");
    return parseInt(h);
}
