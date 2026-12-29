/** Body measurements in inches. Leave `null` until you have measured your own garments. */
export interface SizeRow {
  size: string
  bust: string | null
  waist: string | null
  hip: string | null
}

export const sizeGuide: SizeRow[] = ['XS', 'S', 'M', 'L', 'XL'].map((size) => ({
  size,
  bust: null,
  waist: null,
  hip: null,
}))

export const howToMeasure = [
  { part: 'Bust', text: 'Around the fullest part, with the tape level across your back.' },
  { part: 'Waist', text: 'Around the narrowest part, usually just above the navel.' },
  { part: 'Hip', text: 'Around the fullest part, standing with your feet together.' },
]
