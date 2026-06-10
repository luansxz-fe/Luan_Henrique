function formatarData(data) {
  if (!data) return null

  return new Date(data).toISOString().split('T')[0]
}

module.exports = formatarData