import { NextResponse } from 'next/server';

// Informations pratiques du site (Backend)
// Retournées depuis l'API pour que le frontend les affiche.
const INFO = {
  address: 'MostaPlace — Quartier Centre, Oran, Algérie',
  hours: 'Lun–Sam : 11h–23h · Dim : 12h–22h (service jusqu\'à 22h)',
  phone: '+213 555 00 00 00',
  email: 'contact@mostaplace.dz',
};

export async function GET() {
  return NextResponse.json(INFO);
}
