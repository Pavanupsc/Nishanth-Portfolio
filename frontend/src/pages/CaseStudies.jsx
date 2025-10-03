import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { caseStudies } from '../mock';
import { ArrowLeft, CheckCircle, TrendingUp, Users, Target, Zap } from 'lucide-react';

const CaseStudyDetail = () => {
  const { id } = useParams();
  const study = caseStudies.find((s) => s.id === parseInt(id));

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Case Study Not Found
          </h2>
          <Link to="/case-studies" className="text-blue-600 hover:underline">
            View All Case Studies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <Link
          to="/case-studies"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 font-medium"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Case Studies
        </Link>

        <div className="mb-12">
          <div className="text-sm font-medium text-blue-600 mb-3">
            {study.category}
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {study.title}
          </h1>
          <p className="text-2xl text-gray-700 font-medium mb-6">
            {study.subtitle}
          </p>
          <div className="flex flex-wrap gap-4 text-gray-600 mb-8">
            <div className="flex items-center space-x-2">
              <Users size={18} />
              <span>{study.company}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Target size={18} />
              <span>{study.role}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap size={18} />
              <span>{study.timeline}</span>
            </div>
          </div>
          <p className="text-xl text-gray-700 leading-relaxed">{study.tagline}</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {study.impact.map((item, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl text-center border border-blue-200"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {item.metric}
              </div>
              <div className="text-sm text-gray-700 font-medium">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="prose prose-lg max-w-none mb-16">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                <Target className="text-red-600" size={20} />
              </div>
              The Challenge
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {study.challenge}
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <TrendingUp className="text-blue-600" size={20} />
              </div>
              My Approach
            </h2>
            <div className="space-y-8">
              {study.approach.map((phase, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-8 rounded-xl border border-gray-200"
                >
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xl mr-4 flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {phase.phase}
                      </h3>
                      <p className="text-gray-700 mb-4">{phase.description}</p>
                      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                        <div className="text-sm font-semibold text-blue-900 mb-1">
                          Outcome:
                        </div>
                        <div className="text-blue-800">{phase.outcome}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <CheckCircle className="text-green-600" size={20} />
              </div>
              Key Features Delivered
            </h2>
            <ul className="space-y-4">
              {study.keyFeatures.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                  <CheckCircle
                    className="text-green-600 mr-3 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {study.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl border border-blue-200">
              <div className="text-6xl text-blue-600 mb-4">"</div>
              <p className="text-xl text-gray-800 italic leading-relaxed mb-6">
                {study.testimonial.text}
              </p>
              <div className="text-right">
                <div className="font-bold text-gray-900">
                  — {study.testimonial.author}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="border-t border-gray-200 pt-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Interested in Learning More?
            </h3>
            <p className="text-gray-600 mb-6">
              Let's discuss how I can bring similar results to your organization.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:nishanthvr94@gmail.com"
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all duration-200"
              >
                Get in Touch
              </a>
              <Link
                to="/case-studies"
                className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-all duration-200"
              >
                View Other Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CaseStudiesPage = () => {
  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Case Studies</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deep dives into product challenges, strategic decisions, and measurable
            outcomes across AI-powered platforms and enterprise solutions.
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-12 flex flex-col justify-center">
                  <div className="text-sm font-medium text-blue-600 mb-3">
                    {study.category}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">
                    {study.title}
                  </h2>
                  <p className="text-lg text-gray-700 font-medium mb-4">
                    {study.subtitle}
                  </p>
                  <p className="text-gray-600 mb-6">{study.tagline}</p>
                  <Link
                    to={`/case-studies/${study.id}`}
                    className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700"
                  >
                    Read Full Case Study
                    <ArrowLeft size={18} className="ml-2 rotate-180" />
                  </Link>
                </div>

                <div className="p-12 bg-white">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">
                    Key Impact Metrics
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    {study.impact.map((item, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">
                          {item.metric}
                        </div>
                        <div className="text-sm text-gray-600">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { CaseStudyDetail, CaseStudiesPage };
