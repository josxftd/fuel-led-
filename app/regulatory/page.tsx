import Link from 'next/link';
import { ArrowLeft, Scale, Bot, FileText, CheckCircle, AlertCircle, BookOpen, Shield } from 'lucide-react';
import RegulatoryAI from '../components/RegulatoryAI';

const regulatoryTopics = [
  {
    title: 'Environmental Compliance',
    description: 'Navigate EPA regulations, emissions standards, and environmental impact assessments',
    icon: Shield,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Renewable Energy Standards',
    description: 'Understand RPS requirements, renewable energy certificates, and energy certification',
    icon: FileText,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Carbon Reporting',
    description: 'Learn about GHG reporting, carbon credits, emissions trading, and offset programs',
    icon: CheckCircle,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    title: 'Permits & Licensing',
    description: 'Guidance on facility permits, operational licenses, and regulatory approvals',
    icon: BookOpen,
    color: 'bg-teal-100 text-teal-600',
  },
  {
    title: 'Government Incentives',
    description: 'Discover tax credits, grants, subsidies, and financial incentives for biogas projects',
    icon: AlertCircle,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    title: 'International Standards',
    description: 'Global climate agreements, international certifications, and cross-border compliance',
    icon: Scale,
    color: 'bg-purple-100 text-purple-600',
  },
];

const quickFaqs = [
  {
    question: 'What permits do I need for a biogas facility?',
    answer: 'Typically, you\'ll need air quality permits, water discharge permits, waste management permits, and potentially zoning approvals. Requirements vary by location and facility size.',
  },
  {
    question: 'How do biogas projects contribute to decarbonisation goals?',
    answer: 'Biogas projects capture methane from organic waste (which is 25x more potent than CO2) and convert it to renewable energy, significantly reducing greenhouse gas emissions.',
  },
  {
    question: 'Are there tax incentives for renewable energy projects?',
    answer: 'Yes, many jurisdictions offer investment tax credits, production tax credits, accelerated depreciation, and grants for qualifying renewable energy facilities.',
  },
  {
    question: 'What carbon reporting is required?',
    answer: 'Facilities above certain thresholds must report GHG emissions annually. Biogas projects may also generate carbon credits through emissions reductions.',
  },
];

export default function RegulatoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Home
      </Link>

      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <div className="rounded-full bg-green-100 p-4">
            <Scale className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Regulatory Advisory & Guidance
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Get AI-powered regulatory guidance to help your biogas projects meet decarbonisation aims and comply with environmental regulations
        </p>
      </div>

      {/* AI Chat CTA */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-8 mb-12 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center mb-4">
              <Bot className="h-8 w-8 mr-3" />
              <h2 className="text-2xl font-bold">Interactive AI Regulatory Advisor</h2>
            </div>
            <p className="text-green-50 mb-4">
              Ask questions about regulations, compliance requirements, permits, incentives, and decarbonisation strategies. Our AI advisor provides instant, expert guidance tailored to your specific needs.
            </p>
            <p className="text-sm text-green-100">
              💡 Look for the chat icon in the bottom-right corner to start a conversation
            </p>
          </div>
        </div>
      </div>

      {/* Regulatory Topics Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Regulatory Topics</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regulatoryTopics.map((topic, idx) => {
            const Icon = topic.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-sm p-6 border border-green-100 hover:shadow-md transition-shadow"
              >
                <div className={`${topic.color} rounded-lg p-3 w-fit mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{topic.title}</h3>
                <p className="text-gray-600">{topic.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick FAQ */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Reference</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {quickFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-sm p-6 border border-green-100"
            >
              <h3 className="font-semibold text-gray-900 mb-2 flex items-start">
                <span className="text-green-600 mr-2">Q:</span>
                {faq.question}
              </h3>
              <p className="text-gray-600 text-sm pl-6">
                <span className="text-green-600 mr-2">A:</span>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Resources Section */}
      <div className="bg-green-50 rounded-xl p-8 border border-green-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Important Resources</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">EPA Regulations</h4>
            <p className="text-sm text-gray-600 mb-2">
              U.S. Environmental Protection Agency guidelines for renewable energy facilities
            </p>
            <a
              href="https://www.epa.gov/renewable-energy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-600 hover:text-green-700"
            >
              Visit EPA Website →
            </a>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">IRS Tax Credits</h4>
            <p className="text-sm text-gray-600 mb-2">
              Investment and production tax credits for renewable energy projects
            </p>
            <a
              href="https://www.irs.gov/credits-deductions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-600 hover:text-green-700"
            >
              View Tax Credits →
            </a>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">GHG Reporting</h4>
            <p className="text-sm text-gray-600 mb-2">
              Greenhouse Gas Reporting Program requirements and guidelines
            </p>
            <a
              href="https://www.epa.gov/ghgreporting"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-600 hover:text-green-700"
            >
              Learn More →
            </a>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">State Regulations</h4>
            <p className="text-sm text-gray-600 mb-2">
              Check your state's specific renewable energy and environmental regulations
            </p>
            <p className="text-sm text-gray-500 italic">
              Contact your local environmental agency for state-specific requirements
            </p>
          </div>
        </div>
      </div>

      {/* Regulatory AI Component */}
      <RegulatoryAI />
    </div>
  );
}
