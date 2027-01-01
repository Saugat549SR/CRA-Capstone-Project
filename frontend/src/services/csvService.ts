
import Papa from 'papaparse'

export async function loadCSV<T>(
  filename: string
): Promise<T[]> {

  const response = await fetch(
    `${import.meta.env.BASE_URL}data/${filename}`
  )

  if (!response.ok) {
    throw new Error(
      `Failed to load ${filename}: ${response.status}`
    )
  }

  const csvText = await response.text()

  const result = Papa.parse<T>(csvText, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.trim(),
  })

  if (result.errors.length > 0) {
    console.error('CSV parsing errors:', result.errors)

    throw new Error(`Failed to parse ${filename}`)
  }

  if (result.data.length === 0) {
    throw new Error(`No data found in ${filename}`)
  }

  return result.data
}
