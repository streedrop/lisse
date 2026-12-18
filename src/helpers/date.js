export function formatDate(iso) {
    if (!iso) return '';

    const [y, m, d] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat('fr-CA', { dateStyle: 'long' })
        .format(new Date(y, m - 1, d));
}
