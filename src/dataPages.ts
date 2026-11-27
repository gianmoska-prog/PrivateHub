// PostgREST caps a single response. Large statements and learned category rules
// must be loaded completely rather than silently producing partial charts.
export async function collectDataPages<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>, size = 500): Promise<T[]> {
  const rows: T[] = []
  for (let from = 0; from < 100000; from += size) {
    const { data, error } = await fetchPage(from, from + size - 1)
    if (error) throw error
    if (!data) throw new Error('Incomplete data page')
    rows.push(...data)
    if (data.length < size) return rows
  }
  throw new Error('Data pagination limit reached')
}
