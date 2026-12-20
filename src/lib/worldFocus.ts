/**
 * A pending search handoff from a global search hit to the World tab. World
 * opens the matching section with the term already searched, so a country,
 * plant, animal or topic result never lands on an unrelated landing page.
 */
export type WorldFocus = {
  section?: string
  query?: string
}

let pending: WorldFocus | null = null

export function setWorldFocus(focus: WorldFocus) {
  pending = focus
}

export function peekWorldFocus(): WorldFocus | null {
  return pending
}

export function takeWorldFocus(): WorldFocus | null {
  const focus = pending
  pending = null
  return focus
}
