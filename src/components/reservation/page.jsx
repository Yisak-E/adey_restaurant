'use client';
import { useState } from 'react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    f_name: '',
    l_name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    notes: '',
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Reservation submitted! We’ll be in touch soon.');
    setFormData({
      f_name: '',
      l_name: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      guests: '',
      notes: '',
    });
  };

  return (
    <div id="reservation" className="min-h-screen bg-gradient-to-br from-yellow-100 via-amber-200 to-yellow-300 text-gray-800 px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Reservation Form */}
        <section>
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 space-y-6">
            <h1 className="text-center text-3xl font-serif font-semibold text-amber-700">Book Room & Table</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="f_name"
                placeholder="First Name"
                value={formData.f_name}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
              <input
                type="text"
                name="l_name"
                placeholder="Last Name"
                value={formData.l_name}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
              <input
                type="number"
                name="guests"
                placeholder="Number of Guests"
                value={formData.guests}
                onChange={handleChange}
                required
                min="1"
                className="px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <textarea
              name="notes"
              placeholder="Special requests (e.g. birthday, honeymoon, seating preference)"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500"
            />
            <button
              type="submit"
              className="w-full bg-yellow-700 text-white font-bold py-3 rounded-md hover:bg-yellow-600 transition"
            >
              Submit Reservation
            </button>
          </form>
        </section>

        {/* Special Services Description */}
        <section>
          <div className="bg-amber-50 text-gray-800 px-12 py-20 rounded-xl shadow-xl">
            <h2 className="text-4xl font-bold text-amber-800 mb-6">Special Services at Adey Restaurant</h2>
            <p className="text-xl mb-6 leading-relaxed">
              At <span className="font-semibold">Adey Restaurant</span>, we believe every moment deserves to be celebrated with flavor, tradition, and heartfelt hospitality. Whether you're planning a romantic evening or a grand celebration, we’re here to make it unforgettable.
            </p>
            <ul className="list-disc list-inside space-y-4 text-lg">
              <li><span className="font-semibold">Weddings:</span> Elegant traditional setups and full-service catering for your special day.</li>
              <li><span className="font-semibold">Birthdays:</span> Celebrate with vibrant dishes, music, and a joyful atmosphere.</li>
              <li><span className="font-semibold">Meetings:</span> Quiet, comfortable space for business or community gatherings.</li>
              <li><span className="font-semibold">Dating & Honeymoon Dinners:</span> Intimate ambiance with personalized service and romantic touches.</li>
            </ul>
            <p className="mt-8 text-xl leading-relaxed">
              We also offer a <span className="font-bold text-amber-700">special group discount</span> — when four guests book together at one table, you’ll receive a shared discount as our way of saying thank you for dining with us.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

//https://formspree.io/f/xzzjjwyl