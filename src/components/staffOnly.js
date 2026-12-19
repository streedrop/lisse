import { isStaff } from '../security/role';

// Renders the template only for admins, nothing otherwise
export const staffOnly = (template) => (isStaff() ? template : '');