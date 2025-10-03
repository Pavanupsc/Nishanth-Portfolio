import React, { useState } from 'react';
import { skills } from '../mock';
import {
  Target,
  BarChart3,
  Lightbulb,
  Users,
  CheckSquare,
  TrendingUp,
  Code,
  Brain
} from 'lucide-react';

const SkillsPage = () => {
  const [activeFramework, setActiveFramework] = useState(0);
  const [activePriority, setActivePriority] = useState(null);

  const prioritizationExample = [
    {
      feature: 'AI-powered document verification',
      reach: 500,
      impact: 9,
      confidence: 90,
      effort: 8,
      score: 50.6
    },
    {
      feature: 'Real-time dashboard analytics',
      reach: 400,
      impact: 7,
      confidence: 85,
      effort: 5,
      score: 47.6
    },
    {
      feature: 'Mobile app notifications',
      reach: 450,
      impact: 6,
      confidence: 95,
      effort: 4,
      score: 64.1
    },
    {
      feature: 'Advanced reporting module',
      reach: 300,
      impact: 5,
      confidence: 75,
      effort: 6,
      score: 18.8
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Skills & PM Frameworks
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Interactive showcase of product management methodologies, technical skills,
            and strategic frameworks I use to drive product success.
          </p>
        </div>

        <section className="mb-20">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-12 rounded-2xl border border-blue-200 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Target className="text-blue-600 mr-3" size={32} />
              PM Frameworks in Action
            </h2>
            <p className="text-gray-700 mb-8 text-lg">
              Explore the core product management frameworks I leverage to make
              data-driven decisions and prioritize features effectively.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {skills.frameworks.map((framework, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFramework(idx)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeFramework === idx
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200'
                  }`}
                >
                  {framework.name}
                </button>
              ))}
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {skills.frameworks[activeFramework].name}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {skills.frameworks[activeFramework].description}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-12 rounded-2xl border border-gray-200">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Lightbulb className="text-amber-600 mr-3" size={32} />
              Interactive RICE Prioritization
            </h3>
            <p className="text-gray-700 mb-8">
              Click on features below to see how I use RICE scoring to prioritize
              product roadmap items.
            </p>

            <div className="space-y-4">
              {prioritizationExample
                .sort((a, b) => b.score - a.score)
                .map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() =>
                      setActivePriority(activePriority === idx ? null : idx)
                    }
                    className="bg-white p-6 rounded-xl border border-gray-200 cursor-pointer hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
                            {idx + 1}
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">
                              {item.feature}
                            </h4>
                            <div className="text-sm text-gray-600">
                              Click to see RICE breakdown
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-blue-600">
                          {item.score}
                        </div>
                        <div className="text-sm text-gray-600">RICE Score</div>
                      </div>
                    </div>

                    {activePriority === idx && (
                      <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-4 gap-4">
                        <div className="text-center bg-blue-50 p-4 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">
                            {item.reach}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            Reach (users/quarter)
                          </div>
                        </div>
                        <div className="text-center bg-green-50 p-4 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">
                            {item.impact}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            Impact (0-10)
                          </div>
                        </div>
                        <div className="text-center bg-purple-50 p-4 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">
                            {item.confidence}%
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            Confidence
                          </div>
                        </div>
                        <div className="text-center bg-amber-50 p-4 rounded-lg">
                          <div className="text-2xl font-bold text-amber-600">
                            {item.effort}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            Effort (weeks)
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 p-6 rounded-xl">
              <div className="flex items-start space-x-3">
                <Brain className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <div className="font-bold text-gray-900 mb-2">
                    RICE Formula Explained
                  </div>
                  <div className="text-gray-700">
                    RICE Score = (Reach × Impact × Confidence) ÷ Effort
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    This framework helps prioritize features that maximize impact while
                    considering development resources.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <BarChart3 className="text-green-600 mr-3" size={32} />
            Product Strategy Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.productStrategy.map((skill, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{skill.name}</h3>
                  <span className="text-lg font-bold text-blue-600">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <Code className="text-purple-600 mr-3" size={32} />
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.technical.map((skill, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{skill.name}</h3>
                  <span className="text-lg font-bold text-purple-600">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <Users className="text-blue-600 mr-3" size={32} />
            Leadership & Collaboration
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.leadership.map((skill, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{skill.name}</h3>
                  <span className="text-lg font-bold text-green-600">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SkillsPage;
