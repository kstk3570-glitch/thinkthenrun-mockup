export function backtestReportJson(record: object): string {
  return JSON.stringify(record, null, 2) + '\n'
}

export function downloadBacktestReport(record: { id: string }) {
  const url = URL.createObjectURL(new Blob([backtestReportJson(record)], { type: 'application/json;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'backtest-report-' + record.id + '.json'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
