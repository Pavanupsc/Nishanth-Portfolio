import React from 'react';
import { Link } from 'react-router-dom';
import { profileData, caseStudies, experience, certifications, testimonials } from '../mock';
import { ArrowRight, Briefcase, Award, Users, TrendingUp, Linkedin, Mail } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-gray-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                <span>{profileData.credentials}</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {profileData.name}
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-6">
                {profileData.headline}
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {profileData.summary}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href="mailto:nishanthvr94@gmail.com"
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 hover:shadow-lg flex items-center space-x-2"
                >
                  <Mail size={20} />
                  <span>Get in Touch</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/nishanth-r-vallapu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-200 flex items-center space-x-2"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Briefcase className="text-blue-600" size={24} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-1">
                  {profileData.yearsExperience}+
                </div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="text-green-600" size={24} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-1">
                  {profileData.productsLaunched}+
                </div>
                <div className="text-sm text-gray-600">Products Launched</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Users className="text-purple-600" size={24} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-1">
                  {profileData.teamsLed}
                </div>
                <div className="text-sm text-gray-600">Team Members Led</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                  <Award className="text-amber-600" size={24} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-1">
                  {certifications.length}
                </div>
                <div className="text-sm text-gray-600">Certifications</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Case Studies
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover how I've driven product innovation and business impact across
              AI-powered platforms, fintech, and SaaS solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <div
                key={study.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 border-b border-gray-200">
                  <div className="text-sm font-medium text-blue-600 mb-2">
                    {study.category}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {study.title}
                  </h3>
                  <p className="text-gray-700 font-medium mb-4">
                    {study.subtitle}
                  </p>
                  <p className="text-sm text-gray-600">{study.tagline}</p>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {study.impact.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-1">
                          {item.metric}
                        </div>
                        <div className="text-sm text-gray-600">{item.label}</div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/case-studies/${study.id}`}
                    className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 group-hover:translate-x-1 transition-transform"
                  >
                    View Full Case Study
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/case-studies"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 hover:shadow-lg"
            >
              View All Case Studies
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Career Highlights
            </h2>
            <p className="text-lg text-gray-600">
              8+ years driving product innovation at leading tech companies
            </p>
          </div>

          <div className="space-y-8">
            {experience.slice(0, 4).map((exp, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-blue-600 font-medium mb-2">
                      {exp.company}
                    </p>
                    <p className="text-gray-600">{exp.description}</p>
                  </div>
                  <div className="text-sm text-gray-500 mt-2 md:mt-0 md:text-right">
                    {exp.period}
                  </div>
                </div>
                <ul className="space-y-2 ml-6">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-700 list-disc">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/experience"
              className="inline-flex items-center px-8 py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all duration-200 hover:shadow-lg"
            >
              View Full Experience
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What People Say
            </h2>
            <p className="text-lg text-gray-600">
              Testimonials from colleagues and stakeholders
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <p className="text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-300 pt-4">
                  <div className="font-semibold text-gray-900">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-600">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Let's discuss how I can help drive product innovation and business growth
            for your organization.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:nishanthvr94@gmail.com"
              className="px-8 py-4 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-200 hover:shadow-lg"
            >
              Schedule a Call
            </a>
            <a
              href="https://www.linkedin.com/in/nishanth-r-vallapu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-blue-700 text-white font-medium rounded-lg border-2 border-white hover:bg-blue-800 transition-all duration-200"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
