import Link from 'next/link';
import { Plus, Search, Building2, Users, Briefcase, Heart, Mail, Phone } from 'lucide-react';

// Mock data - in a real app, this would come from a database
const stakeholders = [
  {
    id: 1,
    name: 'ABC Energy Fund',
    type: 'Investor',
    email: 'contact@abcenergy.com',
    phone: '+1 (555) 123-4567',
    projects: 8,
    contracts: 12,
    description: 'Leading renewable energy investment fund focused on biogas and circular economy projects.',
    location: 'New York, USA',
    joinedDate: '2023-06-15',
  },
  {
    id: 2,
    name: 'Green Ventures LLC',
    type: 'Investor',
    email: 'info@greenventures.com',
    phone: '+1 (555) 234-5678',
    projects: 5,
    contracts: 9,
    description: 'Venture capital firm specializing in sustainable energy infrastructure and clean tech.',
    location: 'San Francisco, USA',
    joinedDate: '2023-08-20',
  },
  {
    id: 3,
    name: 'Iowa Farm Cooperative',
    type: 'Producer',
    email: 'partners@iowafarm.coop',
    phone: '+1 (555) 345-6789',
    projects: 3,
    contracts: 7,
    description: 'Large agricultural cooperative providing organic waste feedstock for biogas facilities.',
    location: 'Des Moines, Iowa',
    joinedDate: '2023-09-10',
  },
  {
    id: 4,
    name: 'Community Energy Solutions',
    type: 'Developer',
    email: 'hello@communityenergy.com',
    phone: '+1 (555) 456-7890',
    projects: 6,
    contracts: 10,
    description: 'Full-service developer of community-scale biogas and renewable energy projects.',
    location: 'Austin, Texas',
    joinedDate: '2023-07-05',
  },
  {
    id: 5,
    name: 'Midwest Utility Company',
    type: 'Utility',
    email: 'renewables@midwestutility.com',
    phone: '+1 (555) 567-8901',
    projects: 4,
    contracts: 8,
    description: 'Regional utility company purchasing biogas for grid integration and green energy programs.',
    location: 'Chicago, Illinois',
    joinedDate: '2023-10-01',
  },
  {
    id: 6,
    name: 'Sustainable Agriculture Network',
    type: 'Producer',
    email: 'contact@sustainableag.org',
    phone: '+1 (555) 678-9012',
    projects: 2,
    contracts: 4,
    description: 'Network of organic farms committed to circular economy principles and renewable energy.',
    location: 'Portland, Oregon',
    joinedDate: '2024-01-15',
  },
];

const typeIcons: Record<string, any> = {
  Investor: Briefcase,
  Producer: Users,
  Developer: Building2,
  Utility: Building2,
};

const typeColors: Record<string, string> = {
  Investor: 'bg-purple-100 text-purple-800',
  Producer: 'bg-green-100 text-green-800',
  Developer: 'bg-blue-100 text-blue-800',
  Utility: 'bg-orange-100 text-orange-800',
};

export default function StakeholdersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Stakeholders</h1>
          <p className="text-gray-600 mt-2">
            Connect with investors, producers, developers, and partners in the biogas ecosystem
          </p>
        </div>
        <Link
          href="/stakeholders/new"
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Stakeholder
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search stakeholders..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option value="">All Types</option>
            <option value="Investor">Investors</option>
            <option value="Producer">Producers</option>
            <option value="Developer">Developers</option>
            <option value="Utility">Utilities</option>
          </select>
        </div>
      </div>

      {/* Stakeholders Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stakeholders.map((stakeholder) => {
          const Icon = typeIcons[stakeholder.type] || Users;
          return (
            <div
              key={stakeholder.id}
              className="bg-white rounded-xl shadow-sm border border-green-100 hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${typeColors[stakeholder.type]}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-lg font-semibold text-gray-900">{stakeholder.name}</h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${typeColors[stakeholder.type]}`}>
                        {stakeholder.type}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{stakeholder.description}</p>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-4 w-4 mr-2 text-green-600" />
                    <span className="truncate">{stakeholder.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-4 w-4 mr-2 text-green-600" />
                    {stakeholder.phone}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Heart className="h-4 w-4 mr-2 text-green-600" />
                    {stakeholder.location}
                  </div>
                </div>

                <div className="flex justify-between text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
                  <span>{stakeholder.projects} Projects</span>
                  <span>{stakeholder.contracts} Contracts</span>
                </div>

                <Link
                  href={`/stakeholders/${stakeholder.id}`}
                  className="block w-full text-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium text-sm"
                >
                  View Profile
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {stakeholders.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-green-100">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <div className="text-gray-600 mb-4">No stakeholders found</div>
          <Link
            href="/stakeholders/new"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add First Stakeholder
          </Link>
        </div>
      )}
    </div>
  );
}
