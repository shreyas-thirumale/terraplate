import React from "react";

// Helion Landing Page
// Single-file React component using Tailwind CSS.
// Default export: HelionLandingPage

export default function HelionLandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-semibold">
              H
            </div>
            <div>
              <a href="#" className="text-xl font-semibold tracking-tight">
                Helion
              </a>
              <div className="text-xs text-gray-500">
                AI Assistants for SMBs
              </div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm text-gray-600">
            <a href="#product" className="hover:text-gray-900">
              Product
            </a>
            <a href="#features" className="hover:text-gray-900">
              Features
            </a>
            <a href="#pricing" className="hover:text-gray-900">
              Pricing
            </a>
            <a
              href="#contact"
              className="text-indigo-600 font-medium hover:underline"
            >
              Contact
            </a>
          </nav>

          <div className="md:hidden">
            <button className="inline-flex items-center px-3 py-2 border rounded text-sm">
              Menu
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Helion — lighten the load. Let AI handle the intake.
            </h1>
            <p className="mt-6 text-gray-700 text-lg">
              Helion provides an intelligent front-desk assistant tailored for
              small and medium businesses. Capture client requests, validate
              information, route tasks, and automate follow-ups — all without
              adding headcount.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700"
              >
                Get a demo
              </a>
              <a
                href="#product"
                className="inline-flex items-center gap-2 px-5 py-3 border rounded-md text-gray-700 hover:bg-gray-100"
              >
                See product
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="p-3 bg-white rounded-md shadow-sm">
                <div className="font-semibold">24/7 Intake</div>
                <div className="text-xs mt-1">
                  Chat, email, SMS — Helion collects and summarizes.
                </div>
              </div>
              <div className="p-3 bg-white rounded-md shadow-sm">
                <div className="font-semibold">Error Reduction</div>
                <div className="text-xs mt-1">
                  Structured capture reduces mistakes from manual entry.
                </div>
              </div>
              <div className="p-3 bg-white rounded-md shadow-sm">
                <div className="font-semibold">Fast Setup</div>
                <div className="text-xs mt-1">
                  Integrates with tools you already use in days.
                </div>
              </div>
              <div className="p-3 bg-white rounded-md shadow-sm">
                <div className="font-semibold">Secure</div>
                <div className="text-xs mt-1">
                  Privacy-first design and encrypted storage.
                </div>
              </div>
            </div>
          </div>

          <div className="order-first md:order-last">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="text-sm text-gray-500">Live demo preview</div>
              <div className="mt-4 bg-gray-100 rounded-lg p-4">
                <div className="text-xs text-gray-600">
                  User: "I need to reschedule my appointment and update
                  insurance"
                </div>
                <div className="mt-3 bg-white rounded-md p-4 shadow-sm">
                  <div className="text-sm font-medium">Helion</div>
                  <div className="text-sm text-gray-700 mt-2">
                    Sure — can I get your full name and the date of your
                    appointment? Also, please upload your insurance card or type
                    the policy number.
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="px-3 py-2 bg-indigo-600 text-white rounded text-sm">
                      Upload
                    </button>
                    <button className="px-3 py-2 border rounded text-sm">
                      Type policy
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-xs text-gray-500">
                After capture, Helion auto-validates the policy number, updates
                the appointment, logs the interaction, and notifies the admin
                with a concise summary.
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-20">
          <h2 className="text-2xl font-bold">Core features</h2>
          <p className="text-gray-600 mt-2">
            Everything offices need to automate intake and administrative work —
            without retraining staff.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="font-semibold">Multi-channel Intake</div>
              <div className="text-sm text-gray-600 mt-2">
                Web chat, SMS, email parsing and phone transcription.
                Consolidate every request into a single workflow.
              </div>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="font-semibold">Document Parsing</div>
              <div className="text-sm text-gray-600 mt-2">
                OCR + LLM-powered extraction for IDs, insurance cards, invoices
                and forms.
              </div>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="font-semibold">Smart Routing</div>
              <div className="text-sm text-gray-600 mt-2">
                Automatically send requests to the right person, queue or team
                based on intent and SLA.
              </div>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="font-semibold">Workflow Engine</div>
              <div className="text-sm text-gray-600 mt-2">
                Define SOPs once — have Helion execute them consistently for
                every incoming request.
              </div>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="font-semibold">Integrations</div>
              <div className="text-sm text-gray-600 mt-2">
                Out-of-the-box connectors for Google Sheets, Gmail, Calendars,
                Slack & popular CRMs.
              </div>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <div className="font-semibold">Admin Dashboard</div>
              <div className="text-sm text-gray-600 mt-2">
                Monitor requests, correct data, replay interactions and export
                logs for audits.
              </div>
            </div>
          </div>
        </section>

        <section id="product" className="mt-20">
          <div className="bg-gradient-to-r from-indigo-50 to-sky-50 rounded-lg p-8">
            <h3 className="text-xl font-semibold">
              How Helion works — in three steps
            </h3>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-white rounded shadow-sm">
                <div className="font-semibold">1. Capture</div>
                <div className="text-sm text-gray-600 mt-2">
                  Helion listens across channels and collects the exact
                  information required.
                </div>
              </div>
              <div className="p-4 bg-white rounded shadow-sm">
                <div className="font-semibold">2. Validate</div>
                <div className="text-sm text-gray-600 mt-2">
                  AI checks formats, verifies common fields, and prompts for
                  missing data.
                </div>
              </div>
              <div className="p-4 bg-white rounded shadow-sm">
                <div className="font-semibold">3. Execute</div>
                <div className="text-sm text-gray-600 mt-2">
                  Helion fills systems, schedules, routes, and notifies staff
                  with a concise summary.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mt-20">
          <h2 className="text-2xl font-bold">Pricing</h2>
          <p className="text-gray-600 mt-2">
            Simple, transparent pricing to fit small teams. Custom enterprise
            plans available.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg border">
              <div className="text-sm font-semibold">Starter</div>
              <div className="text-3xl font-extrabold mt-2">
                $79<span className="text-sm font-medium">/mo</span>
              </div>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>Basic chat & email intake</li>
                <li>Google Sheets & Calendar sync</li>
                <li>Up to 1,000 interactions / mo</li>
              </ul>
              <div className="mt-6">
                <a
                  href="#contact"
                  className="block text-center px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  Get started
                </a>
              </div>
            </div>

            <div className="p-6 bg-white rounded-lg border">
              <div className="text-sm font-semibold">Growth</div>
              <div className="text-3xl font-extrabold mt-2">
                $249<span className="text-sm font-medium">/mo</span>
              </div>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>Multi-channel intake + document parsing</li>
                <li>Workflow engine + routing</li>
                <li>Up to 10,000 interactions / mo</li>
              </ul>
              <div className="mt-6">
                <a
                  href="#contact"
                  className="block text-center px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  Start trial
                </a>
              </div>
            </div>

            <div className="p-6 bg-white rounded-lg border">
              <div className="text-sm font-semibold">Scale</div>
              <div className="text-3xl font-extrabold mt-2">Custom</div>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>Advanced integrations & SLA</li>
                <li>Onboarding & support</li>
                <li>Dedicated account manager</li>
              </ul>
              <div className="mt-6">
                <a
                  href="#contact"
                  className="block text-center px-4 py-2 border rounded"
                >
                  Contact sales
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-20">
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="text-gray-600 mt-2">
              Want a demo or custom quote? Drop your info and we'll get back
              within one business day.
            </p>

            <form
              className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Demo request submitted — replace this with real endpoint."
                );
              }}
            >
              <input
                className="p-3 border rounded-md"
                placeholder="Full name"
                required
              />
              <input className="p-3 border rounded-md" placeholder="Company" />
              <input
                className="p-3 border rounded-md col-span-1 md:col-span-2"
                placeholder="Work email"
                type="email"
                required
              />
              <textarea
                className="p-3 border rounded-md col-span-1 md:col-span-2"
                placeholder="How can we help?"
                rows={4}
              />
              <div className="col-span-1 md:col-span-2">
                <button
                  type="submit"
                  className="px-5 py-3 bg-indigo-600 text-white rounded-md"
                >
                  Request demo
                </button>
              </div>
            </form>

            <div className="mt-6 text-sm text-gray-500">
              Or email us at{" "}
              <a href="mailto:hello@helion.ai" className="text-indigo-600">
                hello@helion.ai
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-20 py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Helion. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
