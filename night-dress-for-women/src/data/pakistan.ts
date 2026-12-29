/**
 * Provinces and territories with their larger cities, for the checkout address
 * form. The lists are suggestions: customers can type a town that is not here.
 */
export const provinces = [
  {
    name: 'Punjab',
    cities: ['Lahore', 'Faisalabad', 'Rawalpindi', 'Gujranwala', 'Multan', 'Sialkot', 'Bahawalpur', 'Sargodha', 'Gujrat', 'Sheikhupura', 'Jhang', 'Rahim Yar Khan', 'Sahiwal', 'Okara', 'Kasur', 'Dera Ghazi Khan', 'Wah Cantonment', 'Jhelum'],
  },
  {
    name: 'Sindh',
    cities: ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana', 'Nawabshah', 'Mirpur Khas', 'Jacobabad', 'Shikarpur', 'Khairpur'],
  },
  {
    name: 'Khyber Pakhtunkhwa',
    cities: ['Peshawar', 'Mardan', 'Mingora', 'Abbottabad', 'Kohat', 'Dera Ismail Khan', 'Mansehra', 'Swabi', 'Nowshera', 'Bannu', 'Haripur'],
  },
  { name: 'Balochistan', cities: ['Quetta', 'Turbat', 'Khuzdar', 'Hub', 'Chaman', 'Gwadar', 'Sibi'] },
  { name: 'Islamabad Capital Territory', cities: ['Islamabad'] },
  { name: 'Azad Jammu and Kashmir', cities: ['Muzaffarabad', 'Mirpur', 'Kotli', 'Rawalakot', 'Bhimber'] },
  { name: 'Gilgit-Baltistan', cities: ['Gilgit', 'Skardu', 'Hunza', 'Chilas'] },
] as const

export type Province = (typeof provinces)[number]['name']

export const getCities = (province: string): readonly string[] =>
  provinces.find((p) => p.name === province)?.cities ?? []
