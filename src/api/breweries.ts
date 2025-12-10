export type Brewery = {
  id: string;
  name: string;
  city: string;
  country: string;
};

export async function getBreweries(): Promise<Brewery[]> {
  const res = await fetch('https://api.openbrewerydb.org/breweries');
  if (!res.ok) throw new Error('Network error');
  return res.json();
}

