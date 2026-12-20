import { staffCard } from './staffCard';
import { staffListItem } from './staffListItem';

import { withViewToggle, itemsView } from '../components/viewToggle';

export function staffList(staff){
    return withViewToggle({
        name: 'vue-staff',
        content: (mode) => itemsView({
            mode,
            items: staff,
            listItem: staffListItem,
            cardItem: staffCard,
        })
    });
}
