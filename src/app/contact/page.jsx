'use client'
import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [showPopup, setShowPopup] = useState(false)


  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneRegex = /^[6-9]\d{9}$/  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    let newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email format"
    }

    if (!phoneRegex.test(form.phone)) {
      newErrors.phone = "Enter valid 10 digit Indian number"
    }

    if (form.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setShowPopup(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    }
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center px-4 py-12">


      <div className=" mt-2 max-w-6xl w-full grid md:grid-cols-2 gap-10 bg-white/10 backdrop-blur-lg p-8 md:p-12 rounded-3xl shadow-2xl text-white">

       
        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold">Let’s Connect ✨</h1>
          <p className="text-gray-200">
            Have travel questions? We’d love to hear from you!
          </p>

          <div className="space-y-4 mt-6">
            <div className="flex items-center gap-4">
              <Mail className="text-yellow-300" />
              <span>travelguide@email.com</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-yellow-300" />
              <span>+91 48765 43210</span>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-yellow-300" />
              <span>New Delhi, India</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {errors.name && <p className="text-red-300 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="text"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {errors.email && <p className="text-red-300 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {errors.phone && <p className="text-red-300 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div>
            <textarea
              rows="4"
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {errors.message && <p className="text-red-300 text-sm mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Send Message 🚀
          </button>

        </form>
      </div>

  
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-100">
          <div className="bg-blue-100 rounded-2xl p-8 text-center shadow-2xl w-[90%] max-w-md animate-scaleIn">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              ✅ Message Sent!
            </h2>
            <p className="text-gray-700 mb-6">
              Thank you for contacting us. We will get back to you soon.
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  )
}