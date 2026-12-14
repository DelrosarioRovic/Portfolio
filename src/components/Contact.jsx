import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import sendEmail from './body/contact/fetchingDataMessage'
import { Address, Section, email } from './Profile'

export default function Contact() {
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState('')

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const senderName = data.get('name').trim()
    const senderEmail = data.get('email').trim()
    const content = data.get('message').trim()
    const subject = 'New message from your website'
    if (!senderName || !senderEmail || !content) {
      setStatus('Please enter your name, email, and message.')
      return
    }
    if (!import.meta.env.VITE_MY_API_KEY) {
      const body = content + '\n\n' + senderName + ' <' + senderEmail + '>'
      setStatus('Send the draft in your email app, or email me directly.')
      window.location.href =
        'mailto:' +
        email +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body)
      return
    }
    setPending(true)
    setStatus('')
    try {
      await sendEmail({ senderName, senderEmail, recipientEmail: email, subject, content })
      setStatus('Your message was sent successfully! ✅')
      form.reset()
    } catch {
      setStatus('Error sending email ❌')
    } finally {
      setPending(false)
    }
  }

  return (
    <Section id="contact" title="CONTACT ME" number="5">
      <div className="contact" data-reveal>
        <div>
          <p className="comment">//Get In Touch 👋📄💼</p>
          <Address />
        </div>
        <form onSubmit={submit} onChange={() => setStatus('')}>
          <label>
            Your Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Your Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Your Message
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit" className="btn primary" disabled={pending}>
            Send <FiSend />
          </button>
          <p role="status">{status}</p>
        </form>
      </div>
    </Section>
  )
}
