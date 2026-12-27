export type PaperFill = {
  time: number; side: string; price: number; quantity: number; fee: number; realized?: number
}

export function paperFillsCsv(symbol: string, fills: PaperFill[]): string {
  const escape = (value: string | number) => '"' + String(value).replace(/"/g, '""') + '"'
  const rows: (string | number)[][] = [
    ['symbol', 'time_utc', 'side', 'quantity', 'price_usdt', 'fee_usdt', 'realized_usdt']
  ]
  for (const fill of [...fills].sort((a, b) => a.time - b.time)) {
    rows.push([symbol, new Date(fill.time).toISOString(), fill.side, fill.quantity,
      fill.price, fill.fee, fill.realized ?? ''])
  }
  return rows.map(row => row.map(escape).join(',')).join('\r\n') + '\r\n'
}

export function downloadPaperFills(symbol: string, fills: PaperFill[]) {
  const blob = new Blob([paperFillsCsv(symbol, fills)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'paper-fills-' + symbol + '-' + new Date().toISOString().slice(0, 10) + '.csv'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
