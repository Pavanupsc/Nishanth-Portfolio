import React from 'react';
import { experience, education, certifications } from '../mock';
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

const ExperiencePage = () => {
  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Professional Experience
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive journey through 8+ years of product management excellence
            across AI, SaaS, fintech, and e-commerce platforms.
          </p>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 flex items-center">
            <Briefcase className="text-blue-600 mr-3" size={32} />
            Work Experience
          </h2>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>

            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative pl-20">
                  <div className="absolute left-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {idx + 1}
                  </div>

                  <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {exp.role}
                        </h3>
                        <p className="text-xl text-blue-600 font-medium mb-3">
                          {exp.company}
                        </p>
                        <p className="text-gray-700 mb-4">{exp.description}</p>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 md:ml-4">
                        <Calendar size={16} className="mr-2" />
                        {exp.period}
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                        <Award className="text-green-600 mr-2" size={20} />
                        Key Achievements
                      </h4>
                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex items-start text-gray-700 bg-gray-50 p-4 rounded-lg"
                          >
                            <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 flex items-center">
            <GraduationCap className="text-purple-600 mr-3" size={32} />
            Education
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center font-bold">
                    {edu.degree.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-purple-700">
                    {edu.year}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {edu.degree}
                </h3>
                <p className="text-lg text-purple-700 font-medium mb-3">
                  {edu.field}
                </p>
                <div className="flex items-center text-gray-700 mb-2">
                  <GraduationCap size={16} className="mr-2" />
                  <span>{edu.institution}</span>
                </div>
                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin size={14} className="mr-2" />
                  <span>{edu.location}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-10 flex items-center">
            <Award className="text-amber-600 mr-3" size={32} />
            Certifications & Continuous Learning
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="text-amber-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{cert.organization}</p>
                <div className="text-sm font-medium text-blue-600">{cert.year}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 border border-blue-200 p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Committed to Continuous Growth
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              I'm passionate about staying at the forefront of product management
              best practices, emerging technologies, and industry trends. Currently
              expanding expertise in AI Product Management and advanced analytics.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ExperiencePage;
