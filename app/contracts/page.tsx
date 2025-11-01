'use client';

import Link from 'next/link';
import { Plus, Search, FileText, CheckCircle, Clock, AlertCircle, XCircle, Filter } from 'lucide-react';
import { useState } from 'react';

// Mock data - in a real app, this would come from a database
const contracts = [
  {
    id: 1,
    title: 'Project Financing Agreement - Green Valley',
    project: 'Green Valley Biogas Facility',
    type: 'Finance',
    parties: ['ABC Energy Fund', 'Green Ventures LLC', 'Farm Co-op'],
    status: 'Active',
    value: '$2,500,000',
    startDate: '2024-01-15',
    endDate: '2026-01-15',
    progress: 45,
    milestones: 3,
    completedMilestones: 1,
    lastActivity: '2024-03-15',
  },
  {
    id: 2,
    title: 'Feedstock Supply Contract',
    project: 'Green Valley Biogas Facility',
    type: 'Supply',
    parties: ['Iowa Farm Cooperative', 'Community Energy Solutions'],
    status: 'Active',
    value: '$450,000',
    startDate: '2024-02-01',
    endDate: '2025-02-01',
    progress: 60,
    milestones: 4,
    completedMilestones: 2,
    lastActivity: '2024-03-20',
  },
  {
    id: 3,
    title: 'Energy Purchase Agreement',
    project: 'Rural Energy Cooperative',
    type: 'Purchase',
    parties: ['Midwest Utility Company', 'Rural Energy Cooperative'],
    status: 'Draft',
    value: '$1,200,000',
    startDate: '2024-04-01',
    endDate: '2027-04-01',
    progress: 25,
    milestones: 5,
    completedMilestones: 1,
    lastActivity: '2024-03-18',
  },
  {
    id: 4,
    title: 'Development Partnership Agreement',
    project: 'Farm-First Biogas Network',
    type: 'Partnership',
    parties: ['Community Energy Solutions', 'Sustainable Agriculture Network'],
    status: 'Pending',
    value: '$800,000',
    startDate: '2024-06-01',
    endDate: '2025-06-01',
    progress: 10,
    milestones: 3,
    completedMilestones: 0,
    lastActivity: '2024-03-10',
  },
  {
    id: 5,
    title: 'Operation & Maintenance Contract',
    project: 'Urban Waste to Energy',
    type: 'Service',
    parties: ['Green Ventures LLC', 'Community Energy Solutions'],
    status: 'Active',
    value: '$350,000',
    startDate: '2023-12-01',
    endDate: '2024-12-01',
    progress: 75,
    milestones: 4,
    completedMilestones: 3,
    lastActivity: '2024-03-22',
  },
  {
    id: 6,
    title: 'Term Loan Agreement',
    project: 'Urban Waste to Energy',
    type: 'Finance',
    parties: ['ABC Energy Fund'],
    status: 'Completed',
    value: '$5,000,000',
    startDate: '2023-10-01',
    endDate: '2024-03-01',
    progress: 100,
    milestones: 4,
    completedMilestones: 4,
    lastActivity: '2024-03-01',
  },
];

const statusConfig = {
  Active: { icon: CheckCircle, color: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
  Draft: { icon: Clock, color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-500' },
  Pending: { icon: AlertCircle, color: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
  Completed: { icon: CheckCircle, color: 'bg-gray-100 text-gray-800', dot: 'bg-gray-500' },
  Terminated: { icon: XCircle, color: 'bg-red-100 text-red-800', dot: 'bg-red-500' },
};

export default function ContractsPage() {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContracts = contracts.filter((contract) => {
    const matchesStatus = filterStatus === 'All' || contract.status === filterStatus;
    const matchesSearch =
      contract.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.parties.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contract Lifecycle Management</h1>
          <p className="text-gray-600 mt-2">
            Manage project finance agreements and contracts across all stakeholders
          </p>
        </div>
        <Link
          href="/contracts/new"
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Contract
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search contracts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contracts List */}
      <div className="space-y-4">
        {filteredContracts.map((contract) => {
          const statusInfo = statusConfig[contract.status as keyof typeof statusConfig];
          const StatusIcon = statusInfo.icon;

          return (
            <div
              key={contract.id}
              className="bg-white rounded-xl shadow-sm border border-green-100 hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <Link href={`/contracts/${contract.id}`}>
                          <h3 className="text-xl font-semibold text-gray-900 hover:text-green-600 transition-colors">
                            {contract.title}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600 mt-1">Project: {contract.project}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${statusInfo.color}`}>
                          <span className={`w-2 h-2 rounded-full ${statusInfo.dot} mr-2`}></span>
                          {contract.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Contract Type</div>
                        <div className="text-sm font-medium text-gray-900">{contract.type}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Contract Value</div>
                        <div className="text-sm font-medium text-gray-900">{contract.value}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Duration</div>
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Last Activity</div>
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(contract.lastActivity).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="text-xs text-gray-500 mb-2">Parties</div>
                      <div className="flex flex-wrap gap-2">
                        {contract.parties.map((party, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs font-medium"
                          >
                            {party}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-4">
                      <div>
                        <div className="text-xs text-gray-500">Progress</div>
                        <div className="text-sm font-semibold text-gray-900">{contract.progress}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Milestones</div>
                        <div className="text-sm font-semibold text-gray-900">
                          {contract.completedMilestones} / {contract.milestones}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/contracts/${contract.id}`}
                      className="text-sm text-green-600 hover:text-green-700 font-medium"
                    >
                      View Details →
                    </Link>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${contract.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredContracts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-green-100">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <div className="text-gray-600 mb-4">No contracts found</div>
          <Link
            href="/contracts/new"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create First Contract
          </Link>
        </div>
      )}
    </div>
  );
}
