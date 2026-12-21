// ─────────────────────────────────────────────
// CHEMIN : src/app/(shop)/contact/ContactForm.tsx
// Formulaire de contact (partie client)
// ─────────────────────────────────────────────
'use client'

import { useState } from 'react'
import { Send, MessageCircle } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    message: ''
  })

  const waNumber = '2250759791222'

  const handleSubmit = () => {
    if (!form.nom.trim() || !form.message.trim()) return

    const message = `Bonjour O'Shopping by Shaw !

Je vous contacte depuis votre site web.

Nom : ${form.nom}
Email : ${form.email || 'Non renseigné'}

Message :
${form.message}`

    const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-rose-100 shadow-card">
      <div className="space-y-4">
        <div>
          <label className="input-label">Votre nom</label>
          <input
            value={form.nom}
            onChange={e => setForm(f => ({ ...f, nom: e.target.value }))}
            placeholder="Aminata Koné"
            className="input-field"
          />
        </div>

        <div>
          <label className="input-label">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="votre@email.com (Facultatif)"
            className="input-field"
          />
        </div>

        <div>
          <label className="input-label">Message</label>
          <textarea
            value={form.message}
            onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
            placeholder="Votre message..."
            rows={5}
            className="input-field resize-none"
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!form.nom.trim() || !form.message.trim()}
        className="btn-primary w-full mt-5 py-4"
      >
        <MessageCircle size={16} />
        Envoyer sur WhatsApp
      </button>
    </div>
  )
}
