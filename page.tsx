"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    instagram: "",
    goal: "",
    service: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const message = `New Client 🚀
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Instagram: ${form.instagram}
Service: ${form.service}
Goal: ${form.goal}`;

    window.open(
      `https://wa.me/918106122958?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    try {
      await fetch("http://127.0.0.1:8000/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      alert("Submitted successfully!");
    } catch (e) {
      console.log("Backend offline, WhatsApp sent!");
    }
  };

  return (
    <div className="bg-gray-100 text-gray-800">

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">

          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              From Followers to Fortune:
              <br />
              We Build Instagram Accounts That Pay
            </h1>

            <p className="mb-6 text-gray-200">
              We edit viral content, grow your audience and turn your page into income.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => window.open("https://wa.me/918106122958", "_blank")}
                className="bg-white text-black px-6 py-2 rounded-lg"
              >
                Start Your Growth
              </button>

              <button className="border px-6 py-2 rounded-lg">
                View Work
              </button>
            </div>
          </div>

          <img src="/work/hero.png" className="rounded-xl shadow-lg" />
        </div>
      </section>
      <section className="bg-yellow-100 py-4 text-center font-semibold">
        ⚡ Only 5 clients accepted per month — Apply now
      </section>


      {/* SOCIAL PROOF */}
      <section className="py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Results That Speak🔥</h2>

        <div className="flex justify-center gap-10 text-xl font-semibold">
          <div>
            <p>10M+</p>
            <span className="text-gray-500 text-sm">Monthly Reach</span>
          </div>
          <div>
            <p>500K+</p>
            <span className="text-gray-500 text-sm">Followers Grown</span>
          </div>
          <div>
            <p>100+</p>
            <span className="text-gray-500 text-sm">Clients Served</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Services
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {["Editor", "Need Edited Content", "Full Growth", "DM Automation"].map((item, i) => (
            <div
              key={i}
              onClick={() => setForm({ ...form, service: item })}
              className="bg-white p-6 rounded-xl shadow hover:scale-105 cursor-pointer"
            >
              <h3 className="text-xl font-bold">{item}</h3>
              <p className="text-gray-600 text-sm mt-2">Click to select</p>
            </div>
          ))}
        </div>

        <p className="text-center text-red-500 mt-6 font-semibold">
          ⚠️ Only 5 client slots available this month
        </p>
      </section>

      {/* MY WORK */}
      <section className="py-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Proven Work 🚀
        </h2>

        <div className="relative w-full overflow-hidden flex justify-center items-center">
          <div className="flex items-center gap-6 animate-scroll">

            {[
              "/work/1.jpeg",
              "/work/2.jpeg",
              "/work/3.jpeg",
              "/work/4.jpeg",
              "/work/5.jpeg"
            ].map((src, i) => (
              <div
                key={i}
                className={`
      transition-all duration-500 rounded-xl overflow-hidden shadow-lg
      ${i === 2
                    ? "scale-110 z-10"
                    : "scale-90 opacity-60 blur-[2px]"
                  }
      hover:scale-110 hover:blur-0 hover:opacity-100
    `}
              >
                <img
                  src={src}
                  alt="work"
                  className="w-[260px] h-[460px] object-cover rounded-xl transition-transform duration-500 hover:scale-110"
                />
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10 items-center">

        <img src="/work/why.png" className="rounded-xl shadow-lg" />

        <div>
          <h2 className="text-3xl font-bold mb-4">
            Why Choose Us?
          </h2>

          <ul className="space-y-3 text-gray-600">
            <li>✔ Viral editing strategy</li>
            <li>✔ Proven growth results</li>
            <li>✔ DM automation system</li>
            <li>✔ Monetization guidance</li>
            <li>✔ 7-day trial (risk free)</li>
          </ul>
        </div>

      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">What Clients Say</h2>

        <div className="space-y-6 text-gray-600">
          <p>"Got 200K reach in 2 weeks 🔥"</p>
          <p>"Best Instagram growth service I've used"</p>
          <p>"My page started making money within a month"</p>
        </div>
      </section>

      <p className="text-green-600 text-sm mb-4">
        ✔ Trusted by 100+ creators • Results in 30 days
      </p>

      {/* FORM */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Client Onboarding</h2>

            <input className="border p-2 w-full mb-3" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            <input className="border p-2 w-full mb-3" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input className="border p-2 w-full mb-3" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
            <input className="border p-2 w-full mb-3" name="instagram" placeholder="Instagram Username" value={form.instagram} onChange={handleChange} />
            <input className="border p-2 w-full mb-3" name="goal" placeholder="Your Goal" value={form.goal} onChange={handleChange} />

            <select className="border p-2 w-full mb-4 bg-white" name="service" value={form.service} onChange={handleChange}>
              <option value="">Select Service</option>
              <option value="Editor">Editor</option>
              <option value="Need Edited Content">Need Edited Content</option>
              <option value="Full Growth">Full Growth</option>
              <option value="DM Automation">DM Automation</option>
            </select>

            <button onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded w-full font-bold">
              Get Clients & Grow Now 🚀
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Contact</h2>

            <p>📧 capitalcreator100k@gmail.com</p>
            <p>📸 @capitalcreator100k</p>
            <p>📞 8106122958</p>

            <div className="mt-6 bg-blue-100 p-4 rounded">
              ⚡ Try 7 days risk-free
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-700 text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Ready to turn your Instagram into income?
        </h2>

        <button
          onClick={() => window.open("https://wa.me/918106122958", "_blank")}
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Book Now 🚀
        </button>

        <p className="mt-4">Limited slots available</p>
      </section>

      {/* TAGLINE */}
      <section className="bg-gray-900 text-white text-center py-6">
        <p className="text-lg font-semibold">
          Grow Fast. Monetize Smart. Build Wealth with Instagram
        </p>
      </section>

    </div>
  );
}