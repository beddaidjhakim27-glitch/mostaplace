import { NextResponse } from 'next/server';

// Stockage en mémoire des messages de contact (Backend)
// Dans un projet réel : base de données, file d'attente email, etc.
const STORAGE_KEY = 'mostaplace_contact_messages';
let messages: any[] = [];

function loadMessages() {
  if (typeof window !== 'undefined') return;
  try {
    const raw = process.env.MOSTAPLACE_MESSAGES;
    if (raw) messages = JSON.parse(raw);
  } catch { /* ignore */ }
}

// Initialisation (appelé côté serveur uniquement)
loadMessages();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, guests, message, type } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Les champs nom, email et message sont requis.' },
        { status: 400 }
      );
    }

    const entry = {
      id: Date.now(),
      name: String(name).slice(0, 100),
      email: String(email).slice(0, 100),
      phone: phone ? String(phone).slice(0, 30) : null,
      date: date || null,
      time: time || null,
      guests: guests || '2',
      message: String(message).slice(0, 2000),
      type: type || 'reservation',
      receivedAt: new Date().toISOString(),
    };

    messages.push(entry);
    // Persistance optionnelle via env / fichier dans un vrai déploiement
    process.env.MOSTAPLACE_MESSAGES = JSON.stringify(messages);

    console.log('[MostaPlace API] Nouveau contact:', entry.id, entry.name, entry.type);

    return NextResponse.json({
      success: true,
      message: 'Votre demande a bien été enregistrée. Nous vous répondrons sous 24h.',
      id: entry.id,
    });
  } catch (err) {
    console.error('[MostaPlace API] Erreur contact:', err);
    return NextResponse.json(
      { error: 'Erreur interne du serveur.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Retourne les messages reçus (à des fins de démo / admin)
  return NextResponse.json({
    messages: messages,
    count: messages.length,
  });
}
