import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-sky-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-sky-500/30">
            <Mail className="w-8 h-8 text-sky-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Message Sent!</h2>
          <p className="text-gray-400 mb-6">
            Thanks for reaching out. I'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-400 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400 uppercase tracking-widest mb-4">
          Contact
        </div>
        <h1 className="text-4xl font-bold mb-3">Get In Touch</h1>
        <p className="text-gray-400 mb-10">
          Have a question or want to collaborate? Send a message.
        </p>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={(e) => {
            e.preventDefault()
            const form = e.currentTarget
            const formData = new FormData(form)
            fetch('/contact.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(
                formData as unknown as Record<string, string>,
              ).toString(),
            }).then(() => setSubmitted(true))
          }}
          className="space-y-6"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          {[
            { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
            { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
          ].map((f) => (
            <div key={f.id}>
              <label
                htmlFor={f.id}
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                {f.label}
              </label>
              <input
                type={f.type}
                id={f.id}
                name={f.id}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-colors text-white placeholder-gray-600"
                placeholder={f.placeholder}
              />
            </div>
          ))}

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="w-full px-4 py-2.5 rounded-lg bg-gray-900 border border-white/10 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-colors text-white placeholder-gray-600 resize-none"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 bg-sky-500 hover:bg-sky-400 text-white rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-sky-500/40"
          >
            <Send size={16} />
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
