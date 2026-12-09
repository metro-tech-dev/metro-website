interface EnvConfig {
  appName: string;
  appTagline: string;
  contactEmail: string;
  contactPhone: string;
  officeAddress: string;
}

export const ENV: EnvConfig = {
  appName: import.meta.env.VITE_APP_NAME || 'Metro Finance Limited',
  appTagline: import.meta.env.VITE_APP_TAGLINE || 'Growth Advisory & Capital Solutions',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'info@metrofinancial.co',
  contactPhone: import.meta.env.VITE_CONTACT_PHONE || '+234 810 477 1315',
  officeAddress:
    import.meta.env.VITE_OFFICE_ADDRESS || 'Block 94, Plot 5, The Providence Street, Lekki Phase 1',
};
