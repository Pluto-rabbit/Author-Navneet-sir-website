"use client";
import Image from "next/image";
import { useState } from "react";
import Cart from "@/components/ui/cart";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 font-sans">
      {/* Hero Section */}
      <section id="home" className="relative flex content-center items-center justify-center" style={{minHeight: "85vh"}}>
        <div className="absolute top-0 w-full h-full bg-center bg-cover" style={{
          backgroundImage: "url('/heroimg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}></div>
        <div className="container relative mx-auto z-10">
          <div className="items-center flex flex-wrap">
            <div className="w-full lg:w-6/12 px-4 ml-auto mr-auto text-center">
              <div>
                <h1 className="text-white font-semibold text-5xl drop-shadow-lg">
                  Hi, I'm Navneet — Walking the Tightrope of Life, Just Like You.
                </h1>
                <p className="text-white font-light text-lg mt-4 drop-shadow-md">
                  Your <span className="font-semibold">Pro</span><span className="font-semibold">Per</span> Guide
                </p>
                <div className="mt-8">
                  <a
                    href="#philosophy"
                    className="bg-transparent hover:bg-white/20 text-white rounded-full font-semibold py-3 px-6 border border-white hover:border-transparent transition duration-300 ease-in-out"
                  >
                    Begin Your Journey
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-20 bg-white dark:bg-gray-900">
        <div className="flex flex-col items-center max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-semibold text-gray-800 dark:text-gray-200 mb-8 text-center">The Philosophy of Pro & Per</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-center">
            In 2017, after leaving my stressful job with a multinational bank, I visited a pristine place in Cambodia, called Hariharlaya for a week-long retreat. It was there that I captured a picture of a cart-wheel that would later become the inspiration for my life philosophy.
          </p>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-center">
            What does the middle letter "p" in "ProPer" signify? Let's split the word: "Pro" and "Per". Like a cart-wheel, our lives have two essential components: our <span className="font-bold text-cyan-700 dark:text-cyan-500">PRO</span>fessional lives and our <span className="font-bold text-cyan-700 dark:text-cyan-500">PER</span>sonal lives.
          </p>
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10 text-center">
            Just as a cart needs balanced wheels to move forward smoothly, we need balance between our professional and personal lives to journey effectively toward our goals.
          </p>
          
          <div className="w-full md:w-8/12 mb-12">
            <div className="relative flex flex-col min-w-0 w-full shadow-lg rounded-lg overflow-hidden">
              <img
                alt="Cart-wheel in Cambodia"
                src="/cartimage.jpeg"
                className="w-full align-middle rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-lg font-semibold text-white">
                  The Cart-Wheel of Life
                </h3>
                <p className="text-gray-200 mt-1">
                  Hariharlaya, Cambodia (2017)
                </p>
              </div>
            </div>
          </div>
          
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed text-center max-w-4xl">
            I bring experiences from both my professional and personal life to enrich yours. This world is full of many enlightened souls, who are my inspiration as well and <span className="font-bold text-cyan-700 dark:text-cyan-500">YourProPerGuide</span> is my humble beginning in this direction.
          </p>
        </div>
      </section>
      <Cart />

      {/* Cart Wheel Explanation Section */}
      <section id="cart-wheel-explanation" className="py-20 bg-gray-100 dark:bg-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center">
            <div className="w-full lg:w-10/12 px-4">
              <h2 className="text-4xl font-semibold text-gray-800 dark:text-gray-200 mb-10 text-center">Balancing Life's Cart Wheel</h2>
              
              <div className="flex flex-wrap items-center mb-12">
                <div className="w-full md:w-1/2 px-4 mb-8 md:mb-0">
                  <div className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    <p className="mb-6">
                      Have you ever seen a traditional ox cart and wondered why its balance is so crucial? A rural cart with two wheels requires perfect equilibrium to function properly. If one side is too heavy, the cart tilts, making progress difficult or even impossible.
                    </p>
                    <p className="mb-6">
                      Our lives follow the same principle. The <span className="font-bold text-cyan-700 dark:text-cyan-500">Pro</span>fessional wheel and the <span className="font-bold text-cyan-700 dark:text-cyan-500">Per</span>sonal wheel must be in harmony, with our brain serving as the axle that balances these two critical elements.
                    </p>
                    <p className="mb-6">
                      When we focus too much on career advancement while neglecting family, health, and personal growth, our life's cart becomes unstable. Similarly, focusing solely on personal matters without professional development can lead to an equally unbalanced journey.
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/2 px-4">
                  <div className="relative rounded-lg overflow-hidden shadow-xl">
                    <img
                      alt="Cart Wheel Illustration"
                      src="/cart illustration.webp"
                      className="w-full align-middle rounded-lg"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                      <h3 className="text-lg font-semibold text-white">
                        The Balance of Life
                      </h3>
                      <p className="text-gray-200 mt-1">
                        Finding equilibrium in our journey
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap -mx-4 mb-8">
                <div className="w-full md:w-1/2 px-4 mb-6 md:mb-0">
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 h-full">
                    <h3 className="text-xl font-semibold text-cyan-700 dark:text-cyan-500 mb-4">Professional Wheel</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Career growth & achievement</li>
                      <li>Financial stability & wealth</li>
                      <li>Skills development & expertise</li>
                      <li>Professional relationships</li>
                    </ul>
                  </div>
                </div>
                <div className="w-full md:w-1/2 px-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 h-full">
                    <h3 className="text-xl font-semibold text-cyan-700 dark:text-cyan-500 mb-4">Personal Wheel</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Family & loving relationships</li>
                      <li>Health & physical wellbeing</li>
                      <li>Spiritual growth & inner peace</li>
                      <li>Leisure, hobbies & enjoyment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-white dark:bg-gray-900 relative">
        <div className="absolute top-0 w-full h-full bg-center bg-cover opacity-10" style={{
          backgroundImage: "url('/heroimg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}></div>
        <div className="container relative mx-auto px-4 z-10">
          <div className="flex flex-wrap justify-center text-center mb-12">
            <div className="w-full lg:w-6/12 px-4">
              <h2 className="text-4xl font-semibold text-gray-800 dark:text-gray-200">Blog</h2>
              <p className="text-lg leading-relaxed mt-4 mb-4 text-gray-600 dark:text-gray-400">
                Insights from my professional and personal experiences
              </p>
            </div>
          </div>
          <div className="flex flex-wrap">
            <div className="w-full md:w-4/12 px-4 mb-8">
              <div className="relative flex flex-col min-w-0 break-words bg-gray-50 dark:bg-gray-800 w-full shadow-lg rounded-lg h-full">
                <div className="h-64 overflow-hidden">
                  <img
                    alt="Blog post - Finding Balance"
                    src="/photo1.webp"
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <div className="px-6 py-4 flex-grow">
                  <h3 className="text-xl font-semibold text-cyan-700 dark:text-cyan-400">
                    Finding Balance in a Hectic World
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Strategies for maintaining equilibrium between professional demands and personal well-being.
                  </p>
                  <div className="mt-4">
                    <a
                      href="#"
                      className="text-cyan-700 dark:text-cyan-400 hover:underline font-medium"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-4/12 px-4 mb-8">
              <div className="relative flex flex-col min-w-0 break-words bg-gray-50 dark:bg-gray-800 w-full shadow-lg rounded-lg h-full">
                <div className="h-64 overflow-hidden">
                  <img
                    alt="Blog post - Cart-Wheel Wisdom"
                    src="/cart illustration.webp"
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <div className="px-6 py-4 flex-grow">
                  <h3 className="text-xl font-semibold text-cyan-700 dark:text-cyan-400">
                    The Wisdom of the Cart-Wheel
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    How ancient transportation methods can teach us valuable lessons about modern life.
                  </p>
                  <div className="mt-4">
                    <a
                      href="#"
                      className="text-cyan-700 dark:text-cyan-400 hover:underline font-medium"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-4/12 px-4 mb-8">
              <div className="relative flex flex-col min-w-0 break-words bg-gray-50 dark:bg-gray-800 w-full shadow-lg rounded-lg h-full">
                <div className="h-64 overflow-hidden">
                  <img
                    alt="Blog post - Mindfulness"
                    src="/photo2.webp"
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <div className="px-6 py-4 flex-grow">
                  <h3 className="text-xl font-semibold text-cyan-700 dark:text-cyan-400">
                    Mindfulness in Career Transitions
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Reflections on my journey from banking to philosophy and how mindfulness guided my path.
                  </p>
                  <div className="mt-4">
                    <a
                      href="#"
                      className="text-cyan-700 dark:text-cyan-400 hover:underline font-medium"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quote Section */}
          <div className="flex flex-wrap justify-center mt-12">
            <div className="w-full lg:w-8/12 px-4">
              <blockquote className="p-8 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg border-l-4 border-cyan-700 dark:border-cyan-500">
                <p className="text-xl italic text-gray-700 dark:text-gray-300 mb-4">
                  "I'm not here to show you the perfect path but to share how I found balance when my own path seemed uncertain. My hope is that my journey helps illuminate yours."
                </p>
                <footer className="text-right text-cyan-700 dark:text-cyan-400 font-semibold">
                  — Navneet
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Moved after Blog section as requested */}
      <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center text-center mb-12">
            <div className="w-full lg:w-6/12 px-4">
              <h2 className="text-4xl font-semibold text-gray-800 dark:text-gray-200">About Me</h2>
              <p className="text-lg leading-relaxed mt-4 mb-6 text-gray-600 dark:text-gray-400">
                Former banking professional with over 15 years experience, now dedicated to helping others find balance between their professional ambitions and personal fulfillment through the ProPer philosophy.
              </p>
              <a href="#" className="inline-block bg-cyan-700 hover:bg-cyan-800 text-white font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out">
                Know More
              </a>
            </div>
          </div>
        </div>
      </section>
    

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center text-center mb-12">
            <div className="w-full lg:w-6/12 px-4">
              <h2 className="text-4xl font-semibold text-gray-800 dark:text-gray-200">Contact Me</h2>
              <p className="text-lg leading-relaxed mt-4 mb-4 text-gray-600 dark:text-gray-400">
                There will be much to read, see, and experience here. Take your time, read my stories, and drop me a line. I look forward to hearing from you.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center">
            <div className="w-full lg:w-6/12 px-4">
              <div className="relative flex flex-col min-w-0 break-words bg-white dark:bg-gray-900 w-full mb-6 shadow-lg rounded-lg p-8">
                <form>
                  <div className="mb-4">
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="name">
                      Name
                    </label>
                    <input
                      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-300 dark:bg-gray-800 leading-tight focus:outline-none focus:shadow-outline"
                      id="name"
                      type="text"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="email">
                      Email
                    </label>
                    <input
                      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-300 dark:bg-gray-800 leading-tight focus:outline-none focus:shadow-outline"
                      id="email"
                      type="email"
                      placeholder="Your Email"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 dark:text-gray-300 dark:bg-gray-800 leading-tight focus:outline-none focus:shadow-outline"
                      id="message"
                      placeholder="Your Message"
                      rows="4"
                    ></textarea>
                  </div>
                  <div className="flex items-center justify-center">
                    <button
                      className="bg-cyan-700 hover:bg-cyan-800 text-white font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline transition duration-300 ease-in-out"
                      type="button"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap">
            <div className="w-full text-center">
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">Your ProPer Guide</h3>
              <p className="mb-4">Balancing the wheels of professional and personal life</p>
              <div className="flex justify-center space-x-4 mb-6">
                <a href="#" className="text-gray-400 hover:text-cyan-400">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-cyan-400">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zm8 6.891h-1.998v-2.861c0-1.881-2.002-1.722-2.002 0v2.861h-2v-6h2v1.093c.872-1.616 4-1.736 4 1.548v3.359z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-cyan-400">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
              <p className="text-sm">
                &copy; {new Date().getFullYear()} Your ProPer Guide. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}