import React from "react";
import { Info, Code, Globe } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 p-10">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
          About Us
        </h1>

        {/* Intro Section */}
        <p className="text-lg text-gray-300 leading-relaxed text-center max-w-3xl mx-auto mb-12">
          We are passionate about technology, innovation, and building modern web
          applications that make life easier. Our mission is to combine design
          and functionality into elegant solutions.
        </p>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-gray-700 hover:shadow-pink-500/30 transition-transform transform hover:-translate-y-1">
            <Info className="w-12 h-12 text-pink-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2 text-pink-400">
              Who We Are
            </h2>
            <p className="text-gray-300">
              A creative team of developers focused on delivering clean,
              scalable, and user-friendly solutions.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-gray-700 hover:shadow-purple-500/30 transition-transform transform hover:-translate-y-1">
            <Code className="w-12 h-12 text-purple-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2 text-purple-400">
              What We Do
            </h2>
            <p className="text-gray-300">
              Building modern applications using React, Firebase, and cloud
              technologies with beautiful UI/UX.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-gray-700 hover:shadow-indigo-500/30 transition-transform transform hover:-translate-y-1">
            <Globe className="w-12 h-12 text-indigo-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2 text-indigo-400">
              Our Vision
            </h2>
            <p className="text-gray-300">
              To connect people and businesses worldwide through innovative
              digital experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
