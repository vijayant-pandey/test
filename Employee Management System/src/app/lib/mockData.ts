// Mock data for the EMS system

export interface Project {
  id: string;
  name: string;
  description: string;
  manager: string;
  lead: string;
  members: string[];
  status: 'active' | 'on-hold' | 'completed';
  startDate: string;
  endDate?: string;
}

export interface Task {
  id: string;
  taskKey: string;
  title: string;
  description: string;
  project: string;
  assignedBy: string;
  assignee: string;
  status: 'assigned' | 'in-progress' | 'completed' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string;
  createdOn: string;
  estimatedHours?: number;
  actualHours?: number;
  notes?: string;
}

export interface ScrumReport {
  id: string;
  date: string;
  punchInTime: string;
  tasks: string[];
  blockers: string;
  planForToday: string;
}

export interface DSRReport {
  id: string;
  date: string;
  project: string;
  tasksCompleted: string[];
  hoursWorked: number;
  notes: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  punchInTime: string;
  punchOutTime?: string;
  workLocation: 'office' | 'home';
  totalHours?: number;
  lunchBreak?: number;
  status: 'punched-in' | 'punched-out';
  earlyLeaveReason?: string;
}

export const mockProjects: Project[] = [
  {
    id: 'PRJ001',
    name: 'EMS Rebuild',
    description: 'Complete rebuild of the Employee Management System',
    manager: 'Sarah Johnson',
    lead: 'Michael Chen',
    members: ['You', 'Alice Cooper', 'Bob Smith', 'Emma Davis'],
    status: 'active',
    startDate: '2026-01-15',
    endDate: '2026-06-30',
  },
  {
    id: 'PRJ002',
    name: 'Mobile App Development',
    description: 'Cross-platform mobile application for clients',
    manager: 'David Wilson',
    lead: 'Rachel Green',
    members: ['You', 'Tom Hardy', 'Lisa Anderson'],
    status: 'active',
    startDate: '2026-02-01',
    endDate: '2026-08-15',
  },
  {
    id: 'PRJ003',
    name: 'API Integration',
    description: 'Third-party API integration for payment gateway',
    manager: 'Sarah Johnson',
    lead: 'You',
    members: ['You', 'James Wilson', 'Emily Brown'],
    status: 'active',
    startDate: '2026-03-01',
  },
];

export const mockTasks: Task[] = [
  {
    id: 'TSK001',
    taskKey: 'EMS-101',
    title: 'Design database schema for attendance module',
    description: 'Create comprehensive database schema for the new attendance tracking system',
    project: 'EMS Rebuild',
    assignedBy: 'Michael Chen',
    assignee: 'You',
    status: 'assigned',
    priority: 'high',
    dueDate: '2026-04-05',
    createdOn: '2026-03-28',
    estimatedHours: 8,
  },
  {
    id: 'TSK002',
    taskKey: 'EMS-102',
    title: 'Implement punch in/out API endpoints',
    description: 'Create RESTful API endpoints for attendance punch in and punch out functionality',
    project: 'EMS Rebuild',
    assignedBy: 'Michael Chen',
    assignee: 'You',
    status: 'in-progress',
    priority: 'urgent',
    dueDate: '2026-04-03',
    createdOn: '2026-03-26',
    estimatedHours: 12,
    actualHours: 6.5,
  },
  {
    id: 'TSK003',
    taskKey: 'MOB-45',
    title: 'Create user authentication flow',
    description: 'Implement OAuth 2.0 authentication for mobile app',
    project: 'Mobile App Development',
    assignedBy: 'Rachel Green',
    assignee: 'You',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-04-08',
    createdOn: '2026-03-25',
    estimatedHours: 16,
    actualHours: 10,
  },
  {
    id: 'TSK004',
    taskKey: 'API-23',
    title: 'Review payment gateway documentation',
    description: 'Review and document the payment gateway API requirements',
    project: 'API Integration',
    assignedBy: 'Sarah Johnson',
    assignee: 'You',
    status: 'completed',
    priority: 'medium',
    dueDate: '2026-03-30',
    createdOn: '2026-03-20',
    estimatedHours: 4,
    actualHours: 3.5,
  },
  {
    id: 'TSK005',
    taskKey: 'EMS-89',
    title: 'Update user documentation',
    description: 'Update user documentation for the new features',
    project: 'EMS Rebuild',
    assignedBy: 'Michael Chen',
    assignee: 'You',
    status: 'done',
    priority: 'low',
    dueDate: '2026-03-28',
    createdOn: '2026-03-15',
    estimatedHours: 6,
    actualHours: 5,
  },
  {
    id: 'TSK006',
    taskKey: 'EMS-103',
    title: 'Setup CI/CD pipeline',
    description: 'Configure automated deployment pipeline for staging environment',
    project: 'EMS Rebuild',
    assignedBy: 'Michael Chen',
    assignee: 'You',
    status: 'assigned',
    priority: 'medium',
    dueDate: '2026-04-10',
    createdOn: '2026-03-29',
    estimatedHours: 10,
  },
];

export const mockScrumReports: ScrumReport[] = [
  {
    id: 'SCR001',
    date: '2026-03-31',
    punchInTime: '09:15 AM',
    tasks: ['Continue work on EMS-102', 'Code review for MOB-45'],
    blockers: 'None',
    planForToday: 'Complete API endpoints implementation and conduct code review',
  },
  {
    id: 'SCR002',
    date: '2026-03-28',
    punchInTime: '09:00 AM',
    tasks: ['Work on MOB-45', 'Team standup meeting'],
    blockers: 'Waiting for API documentation',
    planForToday: 'Implement OAuth flow and attend team meeting',
  },
  {
    id: 'SCR003',
    date: '2026-03-27',
    punchInTime: '09:30 AM',
    tasks: ['Testing EMS-102', 'Bug fixes'],
    blockers: 'None',
    planForToday: 'Complete testing and fix reported bugs',
  },
];

export const mockDSRReports: DSRReport[] = [
  {
    id: 'DSR001',
    date: '2026-03-28',
    project: 'EMS Rebuild',
    tasksCompleted: ['EMS-102: Implemented 3 API endpoints', 'EMS-102: Added validation logic'],
    hoursWorked: 6.5,
    notes: 'Good progress on the API implementation. Need to add more test cases.',
  },
  {
    id: 'DSR002',
    date: '2026-03-28',
    project: 'Mobile App Development',
    tasksCompleted: ['MOB-45: Completed OAuth integration', 'MOB-45: Added token refresh logic'],
    hoursWorked: 3,
    notes: 'Authentication flow is working as expected.',
  },
  {
    id: 'DSR003',
    date: '2026-03-27',
    project: 'API Integration',
    tasksCompleted: ['API-23: Reviewed documentation', 'API-23: Created implementation plan'],
    hoursWorked: 9.5,
    notes: 'Documentation review completed. Ready to start implementation.',
  },
];

export const mockAttendance: AttendanceRecord[] = [
  {
    id: 'ATT001',
    date: '2026-03-31',
    punchInTime: '09:15 AM',
    workLocation: 'office',
    status: 'punched-in',
  },
  {
    id: 'ATT002',
    date: '2026-03-28',
    punchInTime: '09:00 AM',
    punchOutTime: '06:30 PM',
    workLocation: 'office',
    totalHours: 9.5,
    lunchBreak: 1,
    status: 'punched-out',
  },
  {
    id: 'ATT003',
    date: '2026-03-27',
    punchInTime: '09:30 AM',
    punchOutTime: '06:15 PM',
    workLocation: 'home',
    totalHours: 8.75,
    lunchBreak: 1,
    status: 'punched-out',
  },
  {
    id: 'ATT004',
    date: '2026-03-26',
    punchInTime: '09:00 AM',
    punchOutTime: '05:30 PM',
    workLocation: 'office',
    totalHours: 8.5,
    lunchBreak: 1,
    status: 'punched-out',
  },
  {
    id: 'ATT005',
    date: '2026-03-25',
    punchInTime: '09:15 AM',
    punchOutTime: '04:00 PM',
    workLocation: 'home',
    totalHours: 6.75,
    lunchBreak: 1,
    status: 'punched-out',
    earlyLeaveReason: 'Medical appointment',
  },
];

export const currentUser = {
  name: 'John Doe',
  email: 'john.doe@company.com',
  role: 'Senior Developer',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
};
