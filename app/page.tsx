import Link from 'next/link';
import { ArrowRight, Leaf, Users, FileText, TrendingUp, Recycle, Scale, Bot } from 'lucide-react';
import RegulatoryAI from './components/RegulatoryAI';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-green-100 p-4">
            <Leaf className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-green-600">BiogasHub</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Connect stakeholders, manage biogas projects, and facilitate sustainable circular economy initiatives
          through our integrated platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Explore Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link
            href="/stakeholders"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-green-600 border-2 border-green-600 rounded-lg hover:bg-green-50 transition-colors font-medium"
          >
            Connect Stakeholders
          </Link>
        </div>
      </div>

      {/* Regulatory Section */}
      <div className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-600 rounded-2xl p-8 mb-16 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className="flex items-center mb-4">
              <Scale className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold">Regulatory Advisory</h2>
            </div>
            <p className="text-lg mb-4 text-green-50">
              Get instant AI-powered guidance on regulatory compliance and decarbonisation requirements for your biogas projects.
            </p>
            <ul className="space-y-2 text-green-50 mb-6">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Environmental regulations and compliance</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Renewable energy standards and certifications</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Carbon emission reporting strategies</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Permits, licensing, and government incentives</span>
              </li>
            </ul>
            <Link
              href="/regulatory"
              className="inline-flex items-center px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors font-medium"
            >
              Explore Regulatory Hub
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="flex-shrink-0">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Bot className="h-16 w-16 mx-auto mb-4 text-white" />
              <p className="text-center text-green-50 font-medium">
                Interactive AI Advisor Available
              </p>
              <p className="text-center text-sm text-green-100 mt-2">
                Click the chat icon to start
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Regulatory AI Chat Component */}
      <RegulatoryAI />

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-green-100 hover:shadow-md transition-shadow">
          <div className="bg-green-100 rounded-lg p-3 w-fit mb-4">
            <Users className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Stakeholder Network</h3>
          <p className="text-gray-600">
            Connect with investors, project developers, farmers, and energy companies in a thriving
            biogas ecosystem.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-green-100 hover:shadow-md transition-shadow">
          <div className="bg-green-100 rounded-lg p-3 w-fit mb-4">
            <FileText className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Contract Management</h3>
          <p className="text-gray-600">
            Streamline project finance agreements with our comprehensive contract lifecycle management
            system.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-green-100 hover:shadow-md transition-shadow">
          <div className="bg-green-100 rounded-lg p-3 w-fit mb-4">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Project Tracking</h3>
          <p className="text-gray-600">
            Monitor project progress, milestones, and performance metrics in real-time.
          </p>
        </div>
      </div>

      {/* Circular Economy Section */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white mb-16">
        <div className="flex items-center mb-4">
          <Recycle className="h-8 w-8 mr-3" />
          <h2 className="text-3xl font-bold">Supporting the Circular Economy</h2>
        </div>
        <p className="text-lg mb-6 text-green-50">
          Our platform enables stakeholders to transform organic waste into renewable energy,
          creating sustainable value chains that benefit communities and the environment.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-semibold mb-2">Waste to Energy</h4>
            <p className="text-green-50 text-sm">
              Convert agricultural and organic waste into clean biogas energy.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-semibold mb-2">Sustainable Partnerships</h4>
            <p className="text-green-50 text-sm">
              Build lasting relationships between farmers, investors, and energy providers.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <h4 className="font-semibold mb-2">Carbon Neutral Goals</h4>
            <p className="text-green-50 text-sm">
              Track and report on environmental impact and carbon reduction achievements.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Fuel[led] Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-green-100">
            <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
            <div className="text-gray-600">Active Projects</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-green-100">
            <div className="text-3xl font-bold text-green-600 mb-2">200+</div>
            <div className="text-gray-600">Stakeholders</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-green-100">
            <div className="text-3xl font-bold text-green-600 mb-2">150+</div>
            <div className="text-gray-600">Contracts</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-green-100">
            <div className="text-3xl font-bold text-green-600 mb-2">25MW</div>
            <div className="text-gray-600">Total Capacity</div>
          </div>
        </div>
      </div>
    </div>
  );
}