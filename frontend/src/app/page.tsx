import {
  MessageSquareDashed,
  Menu,
  Layers,
  Server,
  Zap,
  Database,
  HardDrive,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Chatly | Premium Communication Platform",
  description:
    "Experience premium communication with advanced security, real-time messaging, and seamless collaboration. Chatly transforms how teams connect and engage.",
  keywords: [
    "chatly chat application",
    "real-time messaging",
    "group chat",
    "private chat",
    "community chat",
    "online chat platform",
  ],
  openGraph: {
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}`,
    title: "Chatly | Premium Communication Solution",
    description:
      "Connect with confidence using Chatly's premium communication platform. Advanced security, real-time messaging, and intuitive collaboration tools for modern teams.",
    siteName: "Chatly",
  },
  twitter: {
    card: "summary",
    title: "Chatly | Premium Communication Solution",
    description:
      "Connect with confidence using Chatly's premium communication platform. Advanced security, real-time messaging, and intuitive collaboration tools for modern teams.",
    site: "@yourtwitterhandle",
  },
};

const HomePage = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 flex flex-col min-h-screen">
      {/* Header / Navbar 
        Note: Using a CSS-only "checkbox hack" for the mobile menu 
        so this remains a Server Component without needing 'use client'.
      */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-2.5 rounded-lg shadow-lg">
                <MessageSquareDashed className="w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight text-gray-900">
                Chatly
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a
                href="#"
                className="text-gray-500 hover:text-blue-600 font-medium transition"
              >
                Features
              </a>

              <a
                href="#"
                className="text-gray-500 hover:text-blue-600 font-medium transition"
              >
                About
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex">
              <Link
                href="/sign-up"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-indigo-500/20 transform hover:scale-105"
              >
                Experience Premium
              </Link>
            </div>

            {/* Mobile Menu Toggle (CSS Only) */}
            <div className="md:hidden flex items-center">
              <label
                htmlFor="mobile-menu-toggle"
                className="text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                <Menu className="w-6 h-6" />
              </label>
            </div>
          </div>
        </div>

        {/* Hidden Checkbox for Toggle State */}
        <input
          type="checkbox"
          id="mobile-menu-toggle"
          className="peer hidden"
        />

        {/* Mobile Menu - Shown when checkbox is checked */}
        <div className="hidden peer-checked:block md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <a
              href="#"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            >
              Features
            </a>

            <a
              href="#"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
            >
              About
            </a>
            <div className="pt-4">
              <Link
                href="/sign-up"
                className="block w-full text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-3.5 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-indigo-500/20"
              >
                Experience Premium
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="grow">
        {/* Hero Section */}
        <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-sm font-semibold mb-6 border border-indigo-200 shadow-sm">
              <span className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"></span>
              Now available for Enterprise
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
              Premium <br className="hidden sm:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
                Communication.
              </span>
            </h1>

            <p className="mt-4 text-xl text-gray-700 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Elevate your team's collaboration with enterprise-grade security,
              lightning-fast messaging, and intuitive interface designed for
              modern professionals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/sign-up"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-indigo-500/30 transform hover:scale-105"
              >
                Begin Premium Experience
              </Link>
              <Link
                href="/login"
                className="px-8 py-3.5 rounded-xl bg-white text-gray-800 font-semibold text-lg border border-gray-300 hover:bg-gray-50 transition-all duration-300 shadow-sm transform hover:-translate-y-0.5"
              >
                Access Dashboard
              </Link>
            </div>
          </div>

          {/* Premium Background Decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 opacity-20 pointer-events-none">
            <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
            <div className="absolute top-20 right-10 w-80 h-80 bg-gradient-to-br from-purple-300 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-500"></div>
          </div>
        </section>

        {/* Tech Stack Section */}


        {/* Features Grid */}
        <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Engineered for Excellence
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600">
                      <MessageCircle />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">
                        Lightning-Fast Delivery
                      </h4>
                      <p className="text-gray-600 mt-1">
                        Enterprise-grade infrastructure ensures messages
                        arrive instantly, every time.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600">
                      <ShieldCheck />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">
                        Enterprise Security
                      </h4>
                      <p className="text-gray-600 mt-1">
                        Military-grade encryption protects your sensitive
                        communications at all times.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-purple-600">
                      <Smartphone />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">
                        Universal Access
                      </h4>
                      <p className="text-gray-600 mt-1">
                        Access your conversations anytime, anywhere across
                        all devices.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Abstract Visual Representation */}
              <div className="relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-xl border border-gray-200 shadow-indigo-500/10">
                <div className="space-y-4">
                  {/* Mock Chat Bubbles */}
                  <div className="flex items-end gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-300 to-gray-400"></div>
                    <div className="bg-gradient-to-r from-gray-100 to-gray-50 p-3 rounded-2xl rounded-bl-none max-w-[80%] border border-gray-200">
                      <p className="text-sm text-gray-600">
                        Just experienced the new premium features?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-3 rounded-2xl rounded-br-none max-w-[80%] text-white border border-indigo-400/30">
                      <p className="text-sm">
                        Absolutely! Enterprise-grade performance. ⚡
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-300 to-gray-400"></div>
                    <div className="bg-gradient-to-r from-gray-100 to-gray-50 p-3 rounded-2xl rounded-bl-none max-w-[80%] border border-gray-200">
                      <p className="text-sm text-gray-600">
                        Incredible! Upgrading to premium immediately.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4 text-white">
                <MessageSquareDashed className="w-6 h-6" />
                <span className="font-bold text-xl">Chatly</span>
              </div>
              <p className="text-sm text-gray-400">
                Elevating communication for modern enterprises.
              </p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service"
                    className="hover:text-white transition"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
            © 2026 Chatly. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
