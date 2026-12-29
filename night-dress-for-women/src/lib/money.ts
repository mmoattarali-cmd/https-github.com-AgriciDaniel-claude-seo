const grouping = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** Formats whole rupees the way the shop writes them, e.g. 1999 becomes "Rs. 1,999". */
export const formatPrice = (rupees: number) => `Rs.\u00a0${grouping.format(rupees)}`
