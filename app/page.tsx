import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I’m Nasifa
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Full Stack Developer | React • Next.js • TypeScript • Django
          </p>
          <a
            href="#projects"
            className="inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-2xl shadow hover:bg-gray-100 transition"
          >
            View My Work
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-600 leading-relaxed">
          I am a Computer Science graduate and aspiring software engineer with
          hands-on experience in building full-stack web and mobile applications.
          I enjoy creating clean, user-friendly interfaces and scalable backend
          systems. Currently, I focus on React, Next.js, TypeScript, and Django.
        </p>
      </section>

      {/* Skills Section */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "HTML",
              "CSS",
              "Tailwind CSS",
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Python",
              "Django",
              "MySQL",
              "Firebase",
              "Git & GitHub",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-gray-100 rounded-xl px-4 py-3 text-center font-medium"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-semibold mb-2">Top Tier Learning</h3>
            <p className="text-gray-600 mb-4">
              An education platform built with Next.js and React that connects
              students with expert tutors. Includes course listings, filtering,
              authentication, and responsive UI.
            </p>
            <a
              href="#"
              className="text-indigo-600 font-medium hover:underline"
            >
              View Project
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-semibold mb-2">Concert Booking App</h3>
            <p className="text-gray-600 mb-4">
              A full-stack booking system with user and admin roles, ticket
              management, JWT authentication, and booking rules.
            </p>
            <a
              href="#"
              className="text-indigo-600 font-medium hover:underline"
            >
              View Project
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <p className="text-gray-300 mb-8">
            Feel free to reach out for opportunities, collaborations, or just a
            friendly hello 👋
          </p>

          <div className="flex gap-6">
            <a
              href="mailto:your-email@example.com"
              className="hover:text-indigo-400"
            >
              <Mail />
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="hover:text-indigo-400"
            >
              <Github />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="hover:text-indigo-400"
            >
              <Linkedin />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
