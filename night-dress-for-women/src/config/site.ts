/**
 * Business facts in one place. `null` means "not provided yet": the interface
 * then shows a labelled placeholder instead of an invented detail.
 */
export const site = {
  name: 'Night Dress for Women',
  description:
    'Shop women’s nightwear online in Pakistan: night suits, satin nightwear, pajama sets, ladies night dresses, robes and lounge wear, priced in rupees.',
  announcement: 'Your Comfort, Your Style. Explore Our Collection.',

  country: 'Pakistan',
  currency: 'PKR',

  /** While true, product cards and sections say that the catalogue is sample data,
   *  and shop and product pages stay out of search engines. */
  demoCatalogue: true,

  features: {
    /** Show the account icon once customer accounts exist. */
    accounts: false,
  },

  contact: {
    email: null as string | null,
    phone: null as string | null,
    /** WhatsApp number with country code, digits only. Pakistani mobiles start with 923. */
    whatsapp: null as string | null,
    address: null as string | null,
    /** When messages are answered, for example "Monday to Saturday, 10 am to 6 pm". */
    hours: null as string | null,
  },

  /** Your own story for the About page, one string per paragraph. */
  story: null as string[] | null,

  social: [
    { name: 'Instagram', url: null as string | null },
    { name: 'Facebook', url: null as string | null },
    { name: 'Pinterest', url: null as string | null },
  ],
}
