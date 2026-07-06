import React from 'react';
import { useSaveStore } from './store/saveStore';
import FileUploader from './components/ui/FileUploader';
import MainLayout from './components/layout/MainLayout';

const App: React.FC = () => {
  const { saveData } = useSaveStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {!saveData ? <FileUploader /> : <MainLayout />}
    </div>
  );
};

export default App;