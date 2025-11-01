import Link from 'next/link';
import { ArrowLeft, FileText, Calendar, DollarSign, Users, CheckCircle, Clock, AlertCircle, FileCheck } from 'lucide-react';

// Mock data - in a real app, this would be fetched from a database
const getContract = (id: string) => {
  const contracts: Record<string, any> = {
    '1': {
      id: 1,
      title: 'Project Financing Agreement - Green Valley',
      project: 'Green Valley Biogas Facility',
      projectId: 1,
      type: 'Finance',
      status: 'Active',
      value: '$2,500,000',
      startDate: '2024-01-15',
      endDate: '2026-01-15',
      progress: 45,
      parties: [
        { name: 'ABC Energy Fund', role: 'Lender', email: 'contact@abcenergy.com' },
        { name: 'Green Ventures LLC', role: 'Co-Lender', email: 'info@greenventures.com' },
        { name: 'Farm Co-op', role: 'Borrower', email: 'partners@farmcoop.com' },
      ],
      milestones: [
        {
          id: 1,
          name: 'Initial Funding Disbursement',
          dueDate: '2024-01-20',
          status: 'completed',
          amount: '$500,000',
          completedDate: '2024-01-18',
        },
        {
          id: 2,
          name: 'Construction Milestone 1',
          dueDate: '2024-04-15',
          status: 'in-progress',
          amount: '$750,000',
        },
        {
          id: 3,
          name: 'Construction Milestone 2',
          dueDate: '2024-07-30',
          status: 'pending',
          amount: '$750,000',
        },
        {
          id: 4,
          name: 'Final Disbursement',
          dueDate: '2024-11-15',
          status: 'pending',
          amount: '$500,000',
        },
      ],
      documents: [
        { name: 'Master Loan Agreement', type: 'PDF', uploaded: '2024-01-10', status: 'signed' },
        { name: 'Security Agreement', type: 'PDF', uploaded: '2024-01-12', status: 'signed' },
        { name: 'Project Milestone Schedule', type: 'PDF', uploaded: '2024-01-15', status: 'active' },
      ],
      terms: {
        interestRate: '6.5%',
        repaymentPeriod: '24 months',
        gracePeriod: '6 months',
        collateral: 'Project assets and receivables',
      },
      activities: [
        { date: '2024-03-15', type: 'milestone', description: 'Progress review meeting conducted' },
        { date: '2024-03-10', type: 'payment', description: 'Disbursement request submitted' },
        { date: '2024-02-20', type: 'update', description: 'Construction progress report updated' },
        { date: '2024-01-18', type: 'payment', description: 'Initial funding disbursed' },
        { date: '2024-01-15', type: 'status', description: 'Contract activated' },
      ],
    },
  };
  return contracts[id] || null;
};

const statusConfig = {
  Active: { icon: CheckCircle, color: 'bg-green-100 text-green-800' },
  Draft: { icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  Pending: { icon: AlertCircle, color: 'bg-blue-100 text-blue-800' },
  Completed: { icon: CheckCircle, color: 'bg-gray-100 text-gray-800' },
};

export default function ContractDetailPage({ params }: { params: { id: string } }) {
  const contract = getContract(params.id);

  if (!contract) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Contract Not Found</h1>
          <Link href="/contracts" className="text-green-600 hover:text-green-700">
            ← Back to Contracts
          </Link>
        </div>
      </div>
    );
  }

  const StatusIcon = statusConfig[contract.status as keyof typeof statusConfig].icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/contracts"
        className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Contracts
      </Link>

      {/* Contract Header */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-8 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{contract.title}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${statusConfig[contract.status as keyof typeof statusConfig].color}`}>
                <StatusIcon className="h-4 w-4 mr-1" />
                {contract.status}
              </span>
            </div>
            <p className="text-gray-600">Project: <Link href={`/projects/${contract.projectId}`} className="text-green-600 hover:text-green-700">{contract.project}</Link></p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="flex items-center">
            <FileText className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Contract Type</div>
              <div className="font-semibold text-gray-900">{contract.type}</div>
            </div>
          </div>
          <div className="flex items-center">
            <DollarSign className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Total Value</div>
              <div className="font-semibold text-gray-900">{contract.value}</div>
            </div>
          </div>
          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">Start Date</div>
              <div className="font-semibold text-gray-900">{new Date(contract.startDate).toLocaleDateString()}</div>
            </div>
          </div>
          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-green-600 mr-3" />
            <div>
              <div className="text-sm text-gray-600">End Date</div>
              <div className="font-semibold text-gray-900">{new Date(contract.endDate).toLocaleDateString()}</div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 font-medium">Contract Progress</span>
            <span className="font-semibold text-gray-900">{contract.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full transition-all"
              style={{ width: `${contract.progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Parties */}
          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
            <div className="flex items-center mb-4">
              <Users className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Contract Parties</h2>
            </div>
            <div className="space-y-3">
              {contract.parties.map((party: any, idx: number) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{party.name}</div>
                    <div className="text-sm text-gray-600">{party.role}</div>
                  </div>
                  <a href={`mailto:${party.email}`} className="text-sm text-green-600 hover:text-green-700">
                    Contact
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Milestones</h2>
            <div className="space-y-4">
              {contract.milestones.map((milestone: any) => (
                <div key={milestone.id} className="border-l-4 border-gray-200 pl-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-medium text-gray-900">{milestone.name}</div>
                      <div className="text-sm text-gray-600">
                        Due: {new Date(milestone.dueDate).toLocaleDateString()}
                      </div>
                      {milestone.completedDate && (
                        <div className="text-sm text-green-600">
                          Completed: {new Date(milestone.completedDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{milestone.amount}</div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                        milestone.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {milestone.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activities */}
          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {contract.activities.map((activity: any, idx: number) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-2 mr-3" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-900">{activity.description}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(activity.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Terms & Conditions */}
          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Terms</h2>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-gray-600">Interest Rate</div>
                <div className="font-medium text-gray-900">{contract.terms.interestRate}</div>
              </div>
              <div>
                <div className="text-gray-600">Repayment Period</div>
                <div className="font-medium text-gray-900">{contract.terms.repaymentPeriod}</div>
              </div>
              <div>
                <div className="text-gray-600">Grace Period</div>
                <div className="font-medium text-gray-900">{contract.terms.gracePeriod}</div>
              </div>
              <div>
                <div className="text-gray-600">Collateral</div>
                <div className="font-medium text-gray-900">{contract.terms.collateral}</div>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
            <div className="flex items-center mb-4">
              <FileCheck className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Documents</h2>
            </div>
            <div className="space-y-2">
              {contract.documents.map((doc: any, idx: number) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 text-green-600 mr-2" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                      <div className="text-xs text-gray-500">{doc.type}</div>
                    </div>
                  </div>
                  {doc.status === 'signed' && (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                </div>
              ))}
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
              Upload Document
            </button>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions</h2>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                Update Progress
              </button>
              <button className="w-full px-4 py-2 bg-white text-green-600 border-2 border-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium">
                Request Amendment
              </button>
              <button className="w-full px-4 py-2 bg-white text-green-600 border-2 border-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
