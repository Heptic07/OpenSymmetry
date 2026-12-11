import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import SettingsView from './SettingsView'

it('renders backup controls for a new user', () => {
  const html = renderToStaticMarkup(<SettingsView workouts={[]} onImport={() => 0} />)
  expect(html).toContain('Export workout data')
  expect(html).toContain('Import workout data')
  expect(html).toContain('0 workouts')
  expect(html).toContain('accept="application/json"')
})
