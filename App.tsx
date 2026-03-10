
import React, { useState } from 'react';
import { Task, TaskType, TaskStatus } from './types';
import Dashboard from './components/Dashboard';
import VendorSelectionTask from './components/VendorSelectionTask';
import VendorApprovalTask from './components/VendorApprovalTask';
import VendorRiskTask from './components/VendorRiskTask';

const INITIAL_TASKS: Task[] = [
  {
    id: 'TASK-SEL-001',
    type: TaskType.VENDOR_SELECTION,
    title: 'Vendor Selection: Shanghai Branch Expansion',
    rfqNumber: 'RFQ-2023-10-0042',
    submittedBy: 'John Doe',
    submittedDate: 'Oct 24, 2023',
    dueDate: 'Nov 05, 2023',
    status: TaskStatus.IN_PROGRESS,
    priority: 'High',
    description: 'Compare vendor offers and award business for internet access.'
  },
  {
    id: 'TSK-9942',
    type: TaskType.VENDOR_APPROVAL,
    title: 'Vendor Selection Approval: Data Center Q4',
    rfqNumber: 'RFQ-2023-8492',
    submittedBy: 'Alice Chen',
    submittedDate: 'Oct 20, 2023',
    dueDate: 'Oct 24, 2023',
    status: TaskStatus.PENDING,
    priority: 'High',
    description: 'Review and approve final vendor selection for rack bundle.'
  },
  {
    id: 'TSK-2025-001',
    type: TaskType.VENDOR_RISK,
    title: 'ABC Risk & VFA Review: Logistics Vendor Inc',
    rfqNumber: 'RFQ-2023-9921',
    submittedBy: 'Alice Johnson',
    submittedDate: 'Oct 12, 2023',
    dueDate: 'Oct 25, 2023',
    status: TaskStatus.IN_PROGRESS,
    priority: 'Medium',
    description: 'Deep-dive financial and Anti-Bribery & Corruption risk assessment.'
  }
];

const App: React.FC = () => {
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [tasks] = useState<Task[]>(INITIAL_TASKS);

  const activeTask = tasks.find(t => t.id === activeTaskId);

  const renderActiveTask = () => {
    if (!activeTask) return null;

    switch (activeTask.type) {
      case TaskType.VENDOR_SELECTION:
        return <VendorSelectionTask rfqNumber={activeTask.rfqNumber} onBack={() => setActiveTaskId(null)} />;
      case TaskType.VENDOR_APPROVAL:
        return <VendorApprovalTask taskId={activeTask.id} onBack={() => setActiveTaskId(null)} />;
      case TaskType.VENDOR_RISK:
        return <VendorRiskTask taskId={activeTask.id} onBack={() => setActiveTaskId(null)} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      {!activeTaskId ? (
        <Dashboard tasks={tasks} onSelectTask={(id) => setActiveTaskId(id)} />
      ) : (
        renderActiveTask()
      )}
    </div>
  );
};

export default App;
