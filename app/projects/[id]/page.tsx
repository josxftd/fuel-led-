import Link from 'next/link';
import { ArrowLeft, Users, FileText, Calendar, DollarSign, MapPin, TrendingUp } from 'lucide-react';

// Mock data - in a real app, this would be fetched from a database
const getProject = (id: string) => {
  const projects: Record<string, any> = {
    '1': {
      id: 1,
      name: 'Green Valley Biogas Facility',
      location: 'Iowa, USA',
      capacity: '5.2 MW',
      status: 'Active',
      investors: ['ABC Energy Fund', 'Green Ventures LLC', 'Community Capital'],
      stakeholders: ['Farm Co-op', 'Local Utility', 'Energy Distributor'],
      contracts: 5,
      progress: 75,
      investment: '$4.2M',
      startDate: '2024-01-15',
      description: 'Medium-scale biogas plant converting agricultural waste from local farms into renewable energy. The facility processes 500 tons of organic waste daily and supplies clean energy to 3,000 households.',
      milestones: [
        { name: 'Planning Complete', date: '2024-01-15', status: 'completed' },
        { name: 'Construction Started', date: '2024-02-20', status: 'completed' },
        { name: 'Equipment Installation', date: '2024-04-10', status: 'completed' },
        { name: 'Testing Phase', date: '2024-05-01', status: 'in-progress' },
        { name: 'Full Operation', date: '2024-06-15', status: 'pending' },
      ],
    },
  };
  return projects[id] || null;
};

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = getProject(params.id);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-green-600 hover:text-green-700">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/projects"
        className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Projects
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-8 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
            <p className="text-gray-600">{project.description}</p>
          </div>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            {project.status}
          </span>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="flex items-center">
            <MapPin className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Location</div>
              <div className="font-semibold text-gray-900">{project.location}</div>
            </div>
          </div>
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Capacity</div>
              <div className="font-semibold text-gray-900">{project.capacity}</div>
            </div>
          </div>
          <div className="flex items-center">
            <DollarSign className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Investment</div>
              <div className="font-semibold text-gray-900">{project.investment}</div>
            </div>
          </div>
          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Start Date</div>
              <div className="font-semibold text-gray-900">
                {new Date(project.startDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 font-medium">Overall Progress</span>
            <span className="font-semibold text-gray-900">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full transition-all"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Stakeholders */}
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
          <div className="flex items-center mb-4">
            <Users className="h-5 w-5 text-green-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Stakeholders</h2>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-600 mb-2">Investors</div>
              <div className="space-y-1">
                {project.investors.map((investor: string, idx: number) => (
                  <div key={idx} className="text-gray-900 font-medium">{investor}</div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-2">Partners</div>
              <div className="space-y-1">
                {project.stakeholders.map((stakeholder: string, idx: number) => (
                  <div key={idx} className="text-gray-900 font-medium">{stakeholder}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contracts */}
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Contracts</h2>
            </div>
            <Link
              href={`/contracts?project=${project.id}`}
              className="text-sm text-green-600 hover:text-green-700"
            >
              View All
            </Link>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">{project.contracts}</div>
          <div className="text-sm text-gray-600">Active contracts for this project</div>
          <Link
            href={`/contracts/new?project=${project.id}`}
            className="inline-block mt-4 text-sm text-green-600 hover:text-green-700 font-medium"
          >
            + Create New Contract
          </Link>
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Project Milestones</h2>
        <div className="space-y-4">
          {project.milestones.map((milestone: any, idx: number) => (
            <div key={idx} className="flex items-center">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4">
                {milestone.status === 'completed' && (
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                    ✓
                  </div>
                )}
                {milestone.status === 'in-progress' && (
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white">
                    ⚡
                  </div>
                )}
                {milestone.status === 'pending' && (
                  <div className="w-8 h-8 bg-gray-300 rounded-full" />
                )}
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{milestone.name}</div>
                <div className="text-sm text-gray-600">
                  {new Date(milestone.date).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
