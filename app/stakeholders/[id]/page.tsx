import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Building2, Briefcase, FolderOpen, FileText } from 'lucide-react';

// Mock data - in a real app, this would be fetched from a database
const getStakeholder = (id: string) => {
  const stakeholders: Record<string, any> = {
    '1': {
      id: 1,
      name: 'ABC Energy Fund',
      type: 'Investor',
      email: 'contact@abcenergy.com',
      phone: '+1 (555) 123-4567',
      location: 'New York, USA',
      description: 'Leading renewable energy investment fund focused on biogas and circular economy projects. We provide strategic financing and support to innovative sustainable energy initiatives.',
      joinedDate: '2023-06-15',
      projects: [
        { id: 1, name: 'Green Valley Biogas Facility', role: 'Primary Investor' },
        { id: 3, name: 'Urban Waste to Energy', role: 'Lead Investor' },
        { id: 5, name: 'Community Solar Initiative', role: 'Co-Investor' },
      ],
      contracts: [
        { id: 1, title: 'Project Financing Agreement - Green Valley', status: 'Active' },
        { id: 6, title: 'Term Loan Agreement', status: 'Completed' },
      ],
      totalInvestment: '$12,500,000',
      activeProjects: 8,
      completedProjects: 12,
    },
  };
  return stakeholders[id] || null;
};

export default function StakeholderDetailPage({ params }: { params: { id: string } }) {
  const stakeholder = getStakeholder(params.id);

  if (!stakeholder) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Stakeholder Not Found</h1>
          <Link href="/stakeholders" className="text-green-600 hover:text-green-700">
            ← Back to Stakeholders
          </Link>
        </div>
      </div>
    );
  }

  const typeIcon = stakeholder.type === 'Investor' ? Briefcase : Building2;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/stakeholders"
        className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Stakeholders
      </Link>

      {/* Stakeholder Header */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start">
            <div className="bg-green-100 rounded-lg p-4 mr-4">
              {(() => {
                const Icon = typeIcon;
                return <Icon className="h-8 w-8 text-green-600" />;
              })()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{stakeholder.name}</h1>
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium mb-4">
                {stakeholder.type}
              </span>
              <p className="text-gray-600 max-w-2xl">{stakeholder.description}</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="flex items-center">
            <Mail className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Email</div>
              <a href={`mailto:${stakeholder.email}`} className="font-semibold text-gray-900 hover:text-green-600">
                {stakeholder.email}
              </a>
            </div>
          </div>
          <div className="flex items-center">
            <Phone className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Phone</div>
              <div className="font-semibold text-gray-900">{stakeholder.phone}</div>
            </div>
          </div>
          <div className="flex items-center">
            <MapPin className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Location</div>
              <div className="font-semibold text-gray-900">{stakeholder.location}</div>
            </div>
          </div>
          <div className="flex items-center">
            <FolderOpen className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Member Since</div>
              <div className="font-semibold text-gray-900">
                {new Date(stakeholder.joinedDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stakeholder.activeProjects}</div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stakeholder.completedProjects}</div>
            <div className="text-sm text-gray-600">Completed Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stakeholder.contracts.length}</div>
            <div className="text-sm text-gray-600">Active Contracts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stakeholder.totalInvestment}</div>
            <div className="text-sm text-gray-600">Total Investment</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Projects */}
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <FolderOpen className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Projects</h2>
            </div>
            <Link href={`/projects`} className="text-sm text-green-600 hover:text-green-700">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {stakeholder.projects.map((project: any) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="block p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <div className="font-medium text-gray-900">{project.name}</div>
                <div className="text-sm text-gray-600">{project.role}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Contracts */}
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Contracts</h2>
            </div>
            <Link href={`/contracts`} className="text-sm text-green-600 hover:text-green-700">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {stakeholder.contracts.map((contract: any) => (
              <Link
                key={contract.id}
                href={`/contracts/${contract.id}`}
                className="block p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <div className="font-medium text-gray-900">{contract.title}</div>
                <div className="flex items-center mt-1">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    contract.status === 'Active' ? 'bg-green-100 text-green-800' :
                    contract.status === 'Completed' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {contract.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
