import { isAdmin, isStaff } from '../security/role';

// Renders the template only for admins, nothing otherwise
export const adminOnly = (template) => (isAdmin() ? template : '');

export const staffOnly = (template) => (isStaff() ? template : '');
