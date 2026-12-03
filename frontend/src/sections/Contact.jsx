import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import Icon from '../components/Icons.jsx'
import { profile } from '../data/portfolioData.js'
import { sendContactMessage } from '../services/api.js'

const emptyForm = { name: '', email: '', subject: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Quick checks in the browser; the backend validates again.
function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required'
  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!emailPattern.test(form.email.trim())) errors.email = 'Enter a valid email address'
  if (!form.subject.trim()) errors.subject = 'Subject is required'
  if (!form.message.trim()) errors.message = 'Message is required'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields.' })
      return
    }
    setSending(true)
    setStatus({ type: '', text: '' })
    const result = await sendContactMessage(form)
    setSending(false)
    if (result.ok) {
      setStatus({ type: 'success', text: result.message })
      setForm(emptyForm)
      setErrors({})
    } else {
      setErrors(result.errors)
      setStatus({ type: 'error', text: result.message })
    }
  }

  const field = (name, label, props = {}) => (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {props.multiline ? (
        <textarea id={name} name={name} rows="5" value={form[name]} onChange={handleChange}
          aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`} />
      ) : (
        <input id={name} name={name} type={props.type || 'text'} value={form[name]} onChange={handleChange}
          aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`} />
      )}
      <p id={`${name}-error`} className="field-error">{errors[name]}</p>
    </div>
  )

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading title="Contact" subtitle="Have a question or an opportunity? Send me a message." />
        <div className="contact-grid">
          <div className="card glass contact-links">
            <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
            <p className="meta-line"><Icon name="pin" /> {profile.location}</p>
          </div>

          <form className="card glass contact-form" onSubmit={handleSubmit} noValidate>
            {field('name', 'Name')}
            {field('email', 'Email', { type: 'email' })}
            {field('subject', 'Subject')}
            {field('message', 'Message', { multiline: true })}
            <button type="submit" className="btn btn-primary" disabled={sending}>
              <Icon name="send" size={18} /> {sending ? 'Sending…' : 'Send message'}
            </button>
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.type === 'success' && <Icon name="check" size={18} />}
              {status.type === 'error' && <Icon name="alert" size={18} />}
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
