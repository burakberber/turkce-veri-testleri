export function tutar(girdi) {
  if (!/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/u.test(girdi)) {
    throw new RangeError('Geçersiz tutar')
  }
  const [tam, kurus = ''] = girdi.replaceAll('.', '').split(',')
  return tam + '.' + kurus.padEnd(2, '0')
}

export function tarih(girdi) {
  const eslesme = /^(\d{2})\.(\d{2})\.(\d{4})$/u.exec(girdi)
  if (!eslesme) throw new RangeError('Geçersiz tarih')
  const [, gun, ay, yil] = eslesme
  const iso = [yil, ay, gun].join('-')
  const zaman = new Date(iso + 'T00:00:00Z')
  if (Number.isNaN(zaman.getTime()) || zaman.toISOString().slice(0, 10) !== iso) {
    throw new RangeError('Geçersiz tarih')
  }
  return iso
}

export function arama(girdi) {
  return girdi.normalize('NFC').toLocaleLowerCase('tr')
}
