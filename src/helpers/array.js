export function partition(items, fct) {
    const yes = [];
    const no = [];

    for (const item of items) {
        (fct(item) ? yes : no).push(item);
    }

    return [yes, no];
}
