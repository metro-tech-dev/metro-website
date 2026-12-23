/**
 * File: src/data/nigeriaStates.ts
 * Purpose: Provides Nigerian state and location options for forms.
 * Used by: contact and admin forms.
 * Notes: Static reference data.
 */
export const NIGERIA_STATES_FALLBACK = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Federal Capital Territory (Abuja)',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

export async function fetchNigeriaStates(signal?: AbortSignal): Promise<string[]> {
  const { State } = await import('country-state-city');
  if (signal?.aborted) throw new DOMException('State lookup was cancelled.', 'AbortError');
  const states = State.getStatesOfCountry('NG')
    .map((state) => state.name.trim())
    .map((name) =>
      name === 'Abuja Federal Capital Territory' ? 'Federal Capital Territory' : name
    )
    .filter(Boolean);

  if (states.length === 0) {
    throw new Error('The local Nigeria state directory is temporarily unavailable.');
  }

  return [...new Set([...states, 'Federal Capital Territory'])].sort((a, b) => a.localeCompare(b));
}
