import { Ionicons } from '@expo/vector-icons';

export type Task = {
  id: string;
  category: string;
  title: string;
  time: string;
  status: 'Done' | 'In Progress' | 'To-do';
  icon: {
    name: keyof typeof Ionicons.glyphMap;
    backgroundColor: string;
  };
};

export const TASKS: Task[] = [
  {
    id: '1',
    category: 'Grocery shopping app design',
    title: 'Market Research',
    time: '10:00 AM',
    status: 'Done',
    icon: {
      name: 'grid',
      backgroundColor: '#FF6B8A',
    },
  },
  {
    id: '2',
    category: 'Grocery shopping app design',
    title: 'User flow',
    time: '12:00 PM',
    status: 'In Progress',
    icon: {
      name: 'grid',
      backgroundColor: '#FF6B8A',
    },
  },
  {
    id: '3',
    category: 'Uber Eats redesign challenge',
    title: 'Create Low-fidelity Wireframe',
    time: '07:00 PM',
    status: 'To-do',
    icon: {
      name: 'arrow-down-circle',
      backgroundColor: '#4ADE80',
    },
  },
];

export const FILTER_OPTIONS = [
  'ALL',
  'Done',
  'In Progress',
  'To-do',
] as const;

export type FilterOptions = typeof FILTER_OPTIONS[number];