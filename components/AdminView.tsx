
import React, { useState } from 'react';
import { DatabaseIcon, BookOpenIcon, BarChartIcon } from './icons/Icons';

type AdminTab = 'data' | 'recommendations' | 'tracking';

const AdminView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('data');

  const renderContent = () => {
    switch (activeTab) {
      case 'data':
        return <div className="p-6 bg-gray-50 rounded-lg"><h3 className="text-lg font-semibold">Manage Nutritional Data</h3><p className="mt-2 text-gray-600">Here, admins can add, edit, or remove food items and their corresponding nutritional information from the database. This ensures the AI has accurate and up-to-date data to work with.</p></div>;
      case 'recommendations':
        return <div className="p-6 bg-gray-50 rounded-lg"><h3 className="text-lg font-semibold">Update Dietary Recommendations</h3><p className="mt-2 text-gray-600">This section allows admins to fine-tune the general dietary guidelines and recommendations that the AI uses as a baseline. For example, updating RDIs based on new research.</p></div>;
      case 'tracking':
        return <div className="p-6 bg-gray-50 rounded-lg"><h3 className="text-lg font-semibold">Track User Health Data</h3><p className="mt-2 text-gray-600">Admins can view anonymized, aggregated user health data and dietary trends to monitor the overall effectiveness of the application and identify common nutritional challenges among users.</p></div>;
      default:
        return null;
    }
  };
  
  const TabButton = ({ tab, label, icon }: { tab: AdminTab, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
        activeTab === tab ? 'bg-emerald-500 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Admin Dashboard</h2>
        <p className="mt-2 text-gray-600">Manage application data and monitor user health trends.</p>
      </div>

      <div className="flex justify-center space-x-2 border-b pb-4 mb-6">
        <TabButton tab="data" label="Nutritional Data" icon={<DatabaseIcon className="h-5 w-5"/>} />
        <TabButton tab="recommendations" label="Recommendations" icon={<BookOpenIcon className="h-5 w-5"/>} />
        <TabButton tab="tracking" label="User Tracking" icon={<BarChartIcon className="h-5 w-5"/>} />
      </div>

      <div>
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminView;
