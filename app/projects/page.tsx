import Link from 'next/link';
import { Plus, ArrowRight, TrendingUp, Calendar, DollarSign, MapPin } from 'lucide-react';

// Mock data - in a real app, this would come from a database
const projects = [
  {
    id: 1,
    name: 'Green Valley Biogas Facility',
    location: 'Iowa, USA',
    capacity: '5.2 MW',
    status: 'Active',
    investors: 3,
    contracts: 5,
    progress: 75,
    investment: '$4.2M',
    startDate: '2024-01-15',
    description: 'Medium-scale biogas plant converting agricultural waste from local farms',
  },
  {
    id: 2,
    name: 'Rural Energy Cooperative',
    location: 'Nebraska, USA',
    capacity: '3.8 MW',
    status: 'Planning',
    investors: 2,
    contracts: 3,
    progress: 30,
    investment: '$2.8M',
    startDate: '2024-03-01',
    description: 'Cooperative model connecting 15 local farms to shared biogas infrastructure',
  },
  {
    id: 3,
    name: 'Urban Waste to Energy',
    location: 'California, USA',
    capacity: '8.5 MW',
    status: 'Active',
    investors: 5,
    contracts: 8,
    progress: 90,
    investment: '$7.1M',
    startDate: '2023-11-10',
    description: 'Large-scale facility processing municipal organic waste',
  },
  {
    id: 4,
    name: 'Farm-First Biogas Network',
    location: 'Texas, USA',
    capacity: '2.1 MW',
    status: 'Development',
    investors: 1,
    contracts: 2,
    progress: 15,
    investment: '$1.5M',
    startDate: '2024-05-20',
    description: 'Distributed network of small-scale biogas units across regional farms',
  },
];

const statusColors = {
  Active: 'bg-green-100 text-green-800',
  Planning: 'bg-blue-100 text-blue-800',
  Development: 'bg-yellow-100 text-yellow-800',
  Completed: 'bg-gray-100 text-gray-800',
};

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Biogas Projects</h1>
          <p className="text-gray-600 mt-2">Manage and track all your biogas project initiatives</p>
        </div>
        <Link
          href="/projects/new"
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Project
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow-sm border border-green-100 hover:shadow-md transition-shadow overflow-hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[project.status as keyof typeof statusColors]}`}>
                  {project.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-green-600" />
                  {project.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                  {project.capacity} Capacity
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                  {project.investment}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 text-green-600" />
                  Started {new Date(project.startDate).toLocaleDateString()}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-gray-900">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="flex justify-between text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
                <span>{project.investors} Investors</span>
                <span>{project.contracts} Contracts</span>
              </div>

              <Link
                href={`/projects/${project.id}`}
                className="inline-flex items-center w-full justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium text-sm"
              >
                View Details
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (hidden for now since we have projects) */}
      {projects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">No projects yet</div>
          <Link
            href="/projects/new"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Your First Project
          </Link>
        </div>
      )}
    </div>
  );
}
