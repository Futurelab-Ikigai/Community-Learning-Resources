// District / block / Panchayat field for the profile forms. Shows a dropdown
// when the state's location list is available, otherwise a text box so
// learners from states without a shared list (e.g. Assam) can still sign up.

import { getUIText, translateText } from '../lib/i18n'

export default function LocationField({ value, onChange, options, typed, disabled, field, language, className }) {
  if (typed) {
    return (
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={disabled}
        placeholder={getUIText(`enter_${field}`, language)}
        className={className}
      />
    )
  }
  return (
    <select value={value} onChange={e => onChange(e.target.value)} disabled={disabled} className={className}>
      <option value="">{getUIText(`select_${field}`, language)}</option>
      {options.map(option => <option key={option} value={option}>{translateText(option, language)}</option>)}
    </select>
  )
}
