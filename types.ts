
export enum TaskType {
  VENDOR_SELECTION = 'VENDOR_SELECTION',
  VENDOR_RISK = 'VENDOR_RISK',
  VENDOR_APPROVAL = 'VENDOR_APPROVAL',
}

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED',
}

export interface Task {
  id: string;
  type: TaskType;
  title: string;
  rfqNumber: string;
  submittedBy: string;
  submittedDate: string;
  dueDate: string;
  status: TaskStatus;
  priority: 'High' | 'Medium' | 'Low';
  description: string;
}
