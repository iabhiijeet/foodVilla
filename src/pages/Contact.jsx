import { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'Order Status', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend is configured yet; acknowledge locally without pretending to send.
    setSubmitted(true);
  };

  const reset = () => {
    setForm({ name: '', email: '', subject: 'Order Status', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
            We're here to <span className="text-orange-500">help.</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Have a question about an order, a restaurant, or just want to say hi?
            Our team is ready to assist you 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Support</h2>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-orange-100 p-3 rounded-2xl text-2xl">📦</div>
              <div>
                <h3 className="font-bold text-gray-800">Order Issues</h3>
                <p className="text-sm text-gray-500 mt-1">Is your food late or incorrect? Email us for an instant resolution.</p>
                <a href="mailto:support@foodieapp.com?subject=Order%20Issue" className="text-orange-500 font-bold text-sm mt-3 inline-block hover:underline">Contact support →</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-green-100 p-3 rounded-2xl text-2xl">💼</div>
              <div>
                <h3 className="font-bold text-gray-800">Partner with Us</h3>
                <p className="text-sm text-gray-500 mt-1">Want to grow your business with us? Join our network of top-rated restaurants.</p>
                <a href="mailto:partners@foodieapp.com?subject=Partner%20with%20us" className="text-green-600 font-bold text-sm mt-3 inline-block hover:underline">Apply now →</a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-2xl text-2xl">📧</div>
              <div>
                <h3 className="font-bold text-gray-800">General Inquiry</h3>
                <p className="text-sm text-gray-500 mt-1">For anything else, send us an email and we'll get back to you within 24 hours.</p>
                <a href="mailto:support@foodieapp.com" className="text-blue-600 font-bold text-sm mt-1 inline-block">support@foodieapp.com</a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 border border-gray-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-gray-800">Message Ready</h2>
                <p className="text-gray-500 mt-2">
                  Thanks, {form.name}! We've saved your message. You can email it to us at{' '}
                  <a className="text-orange-500 hover:underline" href={`mailto:support@foodieapp.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}`}>support@foodieapp.com</a>.
                </p>
                <button onClick={reset} className="mt-6 text-orange-500 font-bold hover:underline cursor-pointer">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                    <input
                      required
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                    <input
                      required
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-sm font-bold text-gray-700 ml-1">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option>Order Status</option>
                    <option>Refund Request</option>
                    <option>Technical Issue</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-bold text-gray-700 ml-1">Message</label>
                  <textarea
                    required
                    id="message"
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all active:scale-[0.98] cursor-pointer"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
