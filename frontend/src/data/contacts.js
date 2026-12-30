/** The design system team's addresses. The domain is a placeholder: change it here and every page follows. */
const DOMAIN = 'designsystem.example.com';

export const CONTACTS = {
  support: `support@${DOMAIN}`,
  feedback: `feedback@${DOMAIN}`,
  docs: `docs@${DOMAIN}`,
  partnerships: `partnerships@${DOMAIN}`,
  general: `hello@${DOMAIN}`,
};

export const OFFICE_HOURS = 'Tuesdays, 2:00 to 3:00 PM Eastern';
/** Invites go to the same inbox as email support */
export const officeHoursInvite = `mailto:${CONTACTS.support}?subject=${encodeURIComponent('Office hours invite request')}`;
