"use client";
import { motion } from "framer-motion";

const Page = () => {
  return (
    <div className="font-sans bg-white text-gray-800">
      {/* HERO */}
      <section
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 lg:px-24 
bg-gradient-to-br from-[#151B54] via-[#0A0F3C] to-[##151B54] 
text-white overflow-hidden"
      >
        {/* Animated Gradient Heading */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight 
               bg-gradient-to-r from-[#FFD56B] via-[#FF7BC6] to-[#7DD3FC] 
               bg-clip-text text-transparent animate-gradient"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Your Safe Space to Talk, Heal & Grow
        </motion.h1>

        {/* Smooth Modern Paragraph */}
        <motion.p
          className="mt-4 max-w-2xl text-lg md:text-xl opacity-90 
               bg-gradient-to-r from-white via-[#e0e7ff] to-[#fef9c3]
               bg-clip-text text-transparent animate-gradient-slow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Get private, judgement-free sessions with certified psychologists. For
          stress, anxiety, relationship issues, overthinking — or anything
          troubling your mind.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-8 flex gap-4 flex-wrap justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            className="bg-white text-[#1A237E] font-semibold px-6 py-3 rounded-xl shadow-lg 
                       hover:shadow-xl hover:scale-105 transition-all"
          >
            Book Your Session
          </button>

          <button
            className="border border-white px-6 py-3 rounded-xl font-semibold 
                       hover:bg-white hover:text-[#1A237E] hover:scale-105 transition-all"
          >
            Talk to an Expert
          </button>
        </motion.div>

        <p className="mt-6 text-sm opacity-80">
          You’re not alone — help is just one conversation away.
        </p>
      </section>

      {/* ABOUT */}
      <section className="relative py-28 w-full bg-gradient-to-br from-[#eef2ff] via-white to-[#f8fafc] overflow-hidden px-6 md:px-20">
        {/* Soft floating blurred shapes */}
        <div className="absolute top-10 right-20 w-40 h-40 bg-purple-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-16 w-32 h-32 bg-indigo-300/25 rounded-full blur-3xl animate-bounce"></div>

        {/* Header */}
        <div className="text-center mb-14 relative">
          <h2 className="text-5xl md:text-6xl font-extrabold text-[#2D3E7C] drop-shadow-sm tracking-tight leading-tight">
            Meet{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4c5fab] to-[#6c7fd9]">
              Dr. Healer
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-5 leading-relaxed">
            A compassionate space where your emotions are respected, your story
            matters, and healing becomes a gentle journey — not a struggle.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid md:grid-cols-2 gap-14 items-center max-w-6xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center"
          >
            <div className="absolute inset-0 w-72 h-72 bg-purple-200/30 blur-3xl rounded-full -z-10"></div>

            <img
              src="https://static.vecteezy.com/system/resources/previews/017/776/465/non_2x/woman-during-a-mental-therapy-session-with-a-psychotherapist-or-psychologist-two-women-are-sitting-and-talking-mental-health-concept-illustration-vector.jpg"
              alt="therapy session"
              className="rounded-3xl shadow-xl w-full max-w-md object-cover transition-all duration-500 hover:scale-105"
            />
          </motion.div>

          {/* Bullet List */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {[
              "Certified and experienced mental health professionals",
              "Warm, private & judgment-free therapy sessions",
              "Personalized healing plans backed by psychology",
              "Secure, confidential, encrypted platform",
              "Flexible support — anytime, anywhere",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 group transition-all duration-300"
              >
                <span className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg text-lg font-bold group-hover:scale-110 transition-all">
                  ✓
                </span>
                <p className="text-lg md:text-xl text-gray-700 group-hover:text-[#2D3E7C] transition-all leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Soft Line + CTA */}
        <div className="mt-16 text-center">
          <button className="px-14 py-5 text-lg font-semibold rounded-full tracking-wide bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl hover:scale-110 transition-all duration-300">
            Start Your Journey 💙
          </button>
        </div>
      </section>

      {/* ISSUES */}
      <section className="py-20 bg-gray-50 px-6 md:px-20">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-[#2D3E7C]">
            Issues <span className="text-[#475bb3]">We Help With</span>
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-lg">
            You're not alone — whether it's emotional struggles, life stress, or
            mental health challenges, we're here to help you heal.
          </p>
        </div>

        {/* Grid Items */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            "Stress & Anxiety",
            "Relationship Problems",
            "Overthinking",
            "Confidence Issues",
            "Loneliness",
            "Work Pressure",
            "Family Conflicts",
            "Anger Management",
            "Sleep Problems",
            "Emotional Imbalance",
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-5 rounded-2xl shadow-md cursor-pointer border hover:border-blue-500 hover:shadow-xl hover:bg-blue-50 transition-all duration-300 flex flex-col items-center"
            >
              {/* Icon */}
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-[#e8edff] text-[#2D3E7C] text-2xl mb-3">
                💙
              </div>

              {/* Text */}
              <p className="text-md font-medium text-gray-700">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 md:px-20 bg-white">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#2D3E7C]">
            Our <span className="text-[#475bb3]">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3 text-lg">
            Compassionate, confidential and personalized mental wellness support
            built to help you heal at your own pace.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: "🎧",
              title: "One-on-One Therapy Sessions",
              desc: "Speak privately with certified psychologists via video, audio, or chat.",
            },
            {
              icon: "⚡",
              title: "Instant Support",
              desc: "Access emotional support whenever you need it the most.",
            },
            {
              icon: "🧭",
              title: "Personalized Healing Plans",
              desc: "Get a structured healing journey tailored to your needs.",
            },
            {
              icon: "📅",
              title: "Easy Appointment Booking",
              desc: "Choose your psychologist & session time with ease.",
            },
            {
              icon: "🔒",
              title: "100% Privacy & Security",
              desc: "Your conversations stay safe, encrypted & confidential.",
            },
            {
              icon: "🤝",
              title: "Follow-Up Guidance",
              desc: "Continuous care and progress tracking to support long-term growth.",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-400 hover:scale-[1.03] transition-all duration-300 cursor-pointer text-center"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-semibold text-lg text-[#2D3E7C]">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gray-50 px-6 md:px-20">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-[#2D3E7C]">
            How <span className="text-[#475bb3]">It Works</span>
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-lg">
            Start your healing journey in just a few easy steps — simple, secure
            and stress-free.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-6 md:left-1/2 top-0 w-1 bg-blue-200 h-full rounded"></div>

          <div className="space-y-12">
            {[
              {
                step: "1",
                title: "Sign Up",
                desc: "Create your account in just a few clicks.",
              },
              {
                step: "2",
                title: "Choose Your Psychologist",
                desc: "Browse experts and select the one who fits your needs.",
              },
              {
                step: "3",
                title: "Schedule a Session",
                desc: "Pick a time that works best for you.",
              },
              {
                step: "4",
                title: "Start Talking",
                desc: "Begin therapy through video, audio, or chat.",
              },
              {
                step: "5",
                title: "Receive Continuous Support",
                desc: "Get follow-ups and long-term emotional care.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-start gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Number Badge */}
                <div className="flex-shrink-0 flex justify-center items-center bg-[#2D3E7C] text-white w-12 h-12 rounded-full text-xl font-semibold shadow-md">
                  {item.step}
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:scale-[1.02] transition-all w-full md:max-w-md">
                  <h3 className="font-semibold text-lg text-[#2D3E7C] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Line */}
        <p className="text-center mt-10 text-lg font-semibold text-[#475bb3]">
          Simple • Safe • Supportive 💙
        </p>
      </section>

      {/* WHY US */}
      <section className="py-20 px-6 md:px-20 bg-white">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#2D3E7C]">
            Why <span className="text-[#475bb3]">People Choose Us</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3 text-lg">
            We make mental health support comfortable, reliable, and truly
            personal — designed for real life struggles and real emotional
            healing.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: "💬", title: "Friendly & Non-Judgmental Experts" },
            { icon: "💸", title: "Affordable Mental Health Support" },
            { icon: "✨", title: "Easy-to-use platform" },
             { icon: "🔒", title: "Confidential & Secure Sessions" },
             { icon: "👨‍👩‍👧", title: "Works for All Age Groups" },
            { icon: "⏰", title: "Available Anytime, Anywhere" },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:scale-[1.03] transition-all duration-300 cursor-pointer text-center border border-gray-200 hover:border-blue-400"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-[#2D3E7C]">
                {feature.title}
              </h3>
            </motion.div>
          ))}
        </div>

        <p className="text-center mt-10 text-lg font-medium text-[#475bb3]">
          Trusted by individuals, couples & families worldwide 💙
        </p>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 w-full bg-gradient-to-br from-[#f8fafc] via-white to-[#eef2ff] px-6 md:px-20">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-tight text-[#2D3E7C]">
            What <span className="text-[#475bb3]">People Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-lg">
            Real stories from people who found clarity, confidence, and
            emotional healing.
          </p>
        </div>

        {/* Full Width Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full">
          {[
            {
              name: "Aarav S.",
              feedback:
                "Talking to a psychologist here gave me clarity and peace. I finally feel heard.",
              emoji: "🙂",
            },
            {
              name: "Neha P.",
              feedback:
                "I feel lighter and more confident after my sessions. My anxiety is finally manageable.",
              emoji: "💙",
            },
            {
              name: "Rahul K.",
              feedback:
                "The sessions helped me rebuild confidence and overcome overthinking. Life feels different now.",
              emoji: "🌿",
            },
          ].map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 
        hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center"
            >
              {/* Emoji Profile */}
              <div className="text-5xl mb-5 animate-pulse">{user.emoji}</div>

              {/* Feedback */}
              <p className="italic text-gray-700 text-lg leading-relaxed mb-6">
                "{user.feedback}"
              </p>

              {/* Name */}
              <h4 className="font-semibold text-[#2D3E7C] text-xl">
                {user.name}
              </h4>
            </motion.div>
          ))}
        </div>

        {/* Bottom Line */}
        <p className="text-center mt-14 text-2xl font-semibold text-[#475bb3]">
          You're not alone — healing is possible 💙
        </p>
      </section>

      {/* CTA */}
      <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-br from-[#f8fafc] via-white to-[#eef2ff] overflow-hidden">
        {/* Soft floating background shapes */}
        <div className="absolute top-10 left-20 w-20 h-20 bg-purple-300/10 blur-3xl rounded-full animate-slowBounce"></div>
        <div className="absolute bottom-10 right-20 w-24 h-24 bg-indigo-300/10 blur-3xl rounded-full animate-slowPulse"></div>

        {/* Main Card FULL WIDTH */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative w-full px-6 md:px-20 py-16 md:py-24 text-center rounded-none md:rounded-3xl
    backdrop-blur-xl bg-white/50 shadow-2xl border border-white/50"
        >
          {/* Background Gradient Glow */}
          <div className="absolute inset-0 rounded-none md:rounded-3xl -z-10 bg-gradient-to-r from-purple-300 to-indigo-300 opacity-40 blur-[90px]"></div>

          {/* Badge */}
          <div className="w-full flex justify-center mb-6">
            <span
              className="flex items-center justify-center gap-4 px-12 py-5 
      bg-white/25 backdrop-blur-xl border border-white/30 rounded-full shadow-[0_0_25px_rgba(140,82,255,0.25)]
      hover:scale-110 transition-all duration-300"
            >
              <span
                className="h-12 w-12 flex items-center justify-center rounded-full 
        bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-3xl shadow-lg animate-[pulse_2s_infinite]"
              >
                💙
              </span>

              <span
                className="text-xl md:text-3xl font-extrabold text-transparent bg-clip-text 
        bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 animate-[shine_3s_linear_infinite]"
              >
                ✨ Call To Action ✨
              </span>
            </span>
          </div>

          <style>
            {`
      @keyframes shine {
        0% { filter: brightness(1); }
        50% { filter: brightness(1.4); }
        100% { filter: brightness(1); }
      }
      `}
          </style>

          {/* Title */}
          <h2
            className="text-4xl md:text-6xl font-bold leading-tight"
            style={{ color: "#2D3E7C" }}
          >
            Start your journey to mental wellness today.
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-6 leading-relaxed">
            We’re here to walk with you every step of the way.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <button
              className="px-12 py-4 text-lg font-semibold text-white rounded-full 
      bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-110 transition-all duration-300 shadow-xl"
            >
              Book Your First Session
            </button>

            <button
              className="px-12 py-4 text-lg font-semibold rounded-full border border-indigo-400 text-indigo-600 
      hover:bg-indigo-600 hover:text-white hover:scale-110 transition-all duration-300 shadow-lg"
            >
              Get Started
            </button>
          </div>

          {/* Trust Line */}
          <div className="mt-14 flex flex-wrap justify-center gap-14 text-gray-500">
            {["🔒 Confidential", "💛 Empathetic", "⭐ Trusted Experts"].map(
              (item, i) => {
                const [icon, label] = item.split(" ");
                const gradient = [
                  "from-indigo-600 to-purple-600",
                  "from-purple-600 to-pink-500",
                  "from-blue-500 to-cyan-500",
                ][i];

                return (
                  <span
                    key={i}
                    className="group flex flex-col items-center gap-2 cursor-pointer transition-all duration-300"
                  >
                    <span className="text-4xl group-hover:scale-125 transition-all duration-300">
                      {icon}
                    </span>
                    <span
                      className={`text-lg md:text-2xl font-semibold bg-gradient-to-r ${gradient} text-transparent bg-clip-text group-hover:opacity-100 opacity-80 transition-all`}
                    >
                      {label}
                    </span>
                    <div className="h-1 w-0 bg-indigo-500 group-hover:w-10 transition-all duration-300 rounded-full"></div>
                  </span>
                );
              }
            )}
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1d2b59] text-white pt-16 pb-10 px-6">
        {/* Top Grid */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 lg:grid-cols-4 gap-10 text-center md:text-left">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold">Dr. Healer 💙</h3>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">
              A safe space to talk, heal and grow — privately with certified
              therapists.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition cursor-pointer">
                Home
              </li>
              <li className="hover:text-white transition cursor-pointer">
                About
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Therapists
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Book Session
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition cursor-pointer">
                FAQs
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Terms & Conditions
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Contact</h4>
            <p className="text-gray-300 text-sm">📍 Pune, India</p>
            <p className="text-gray-300 text-sm mt-1">☎ +91 99999 88888</p>
            <p className="text-gray-300 text-sm mt-1">✉ support@drhealer.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/20 my-8"></div>

        {/* Bottom Section */}
        <div className="text-center">
          <div className="flex justify-center gap-6 text-2xl mb-4">
            <span className="hover:text-gray-200 cursor-pointer transition">
              📘
            </span>
            <span className="hover:text-gray-200 cursor-pointer transition">
              📷
            </span>
            <span className="hover:text-gray-200 cursor-pointer transition">
              🐦
            </span>
            <span className="hover:text-gray-200 cursor-pointer transition">
              ▶️
            </span>
          </div>

          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} Dr. Healer — All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Page;
