export interface Position {
  latitude: number;
  longitude: number;
}
interface LocalityInfo {
  administrative: {
    name: string;
    description?: string;
    order: number;
    wikidataId?: string;
    geonameId?: number;
  }[];
  informative: {
    name: string;
    description?: string;
    order: number;
    wikidataId?: string;
    geonameId?: number;
  }[];
}

export interface Address {
  latitude: number;
  longitude: number;
  lookupSource: string;
  localityLanguageRequested: string;
  continent: string;
  continentCode: string;
  countryName: string;
  countryCode: string;
  principalSubdivision: string;
  principalSubdivisionCode: string;
  city: string;
  locality: string;
  postcode: string;
  plusCode: string;
  localityInfo: LocalityInfo;
}

export async function getAddress({ latitude, longitude }: Position) {
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`,
  );
  if (!res.ok) throw Error("Failed getting address");

  const data: Address = await res.json();
  return data;
}
