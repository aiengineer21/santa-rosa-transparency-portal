/**
 * Santa Rosa City, Laguna: FY 2027 budget transparency portal.
 * The only file this fork edits. Check it with `npm run check`.
 *
 * Santa Rosa is a lone legislative district served by the Laguna 2nd District
 * Engineering Office, which also serves Biñan, Calamba and Laguna's 1st and 2nd
 * districts (Tier B): its figures are shown whole, never split.
 *
 * "Santa Rosa" is also a town in other provinces, so the search needs both
 * "Santa Rosa" and "Laguna". Titles that write "Sta. Rosa" are not searched:
 * "Sta." is also the road-stationing marker, and it brings in unrelated lines.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'santa-rosa-city',
  kind: 'city',
  name: 'City of Santa Rosa, Laguna',
  shortName: 'Santa Rosa',
  // TODO(user): confirm who runs this portal.
  operator: { name: 'Community-run, not affiliated with the City Government' },
  siteUrl: 'https://santa-rosa-budget-portal.vercel.app',
  scope: {
    offices: ['Laguna 2nd District Engineering Office'],
    places: [
      { label: 'Santa Rosa City', q: 'Santa Rosa City', region: 'IV-A' },
      { label: 'Santa Rosa, Laguna', q: 'Santa Rosa, Laguna', region: 'IV-A' },
    ],
    districts: ['leg:santa-rosa-city:lone'],
    exclude: [],
  },
  reporting: { enabled: false },
});
