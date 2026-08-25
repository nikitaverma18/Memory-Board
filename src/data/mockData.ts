export type NoteColor = 'yellow' | 'blue' | 'green' | 'pink' | 'purple' | 'orange';

export type Category =
  | 'All' |'Learning' |'Work' |'Personal' |'Ideas' |'Important' |'Archived';

export interface BoardMember {
  id: string;
  name: string;
  avatar: string;
  role: 'admin' | 'member';
  email: string;
  joinedAt: string;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, 'All' | 'Archived'>;
  color: NoteColor;
  isImportant: boolean;
  isArchived: boolean;
  reminder: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string; // BoardMember id
}

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'member-001',
    name: 'Priya Sharma',
    avatar: 'PS',
    role: 'admin',
    email: 'priya.sharma@memoryboard.app',
    joinedAt: '2026-01-15',
  },
  {
    id: 'member-002',
    name: 'Arjun Mehta',
    avatar: 'AM',
    role: 'member',
    email: 'arjun.mehta@memoryboard.app',
    joinedAt: '2026-02-03',
  },
  {
    id: 'member-003',
    name: 'Sofia Reyes',
    avatar: 'SR',
    role: 'member',
    email: 'sofia.reyes@memoryboard.app',
    joinedAt: '2026-03-20',
  },
];

export const INITIAL_MEMORIES: Memory[] = [
  {
    id: 'memory-001',
    title: 'Finish Module 5B',
    description:
      'Complete the advanced CSS animations section and submit the final quiz before the deadline. Check the course platform for updated resources.',
    category: 'Learning',
    color: 'blue',
    isImportant: true,
    isArchived: false,
    reminder: '2026-08-12T10:00',
    createdAt: '2026-08-01T09:15:00',
    updatedAt: '2026-08-01T09:15:00',
    createdBy: 'member-001',
  },
  {
    id: 'memory-002',
    title: 'Prepare for frontend interview',
    description:
      'Review system design patterns, practice LeetCode medium problems (arrays + trees), and prepare 3 STAR-format behavioral answers.',
    category: 'Work',
    color: 'yellow',
    isImportant: true,
    isArchived: false,
    reminder: '2026-08-15T09:00',
    createdAt: '2026-08-02T14:30:00',
    updatedAt: '2026-08-02T14:30:00',
    createdBy: 'member-002',
  },
  {
    id: 'memory-003',
    title: 'Update portfolio website',
    description:
      'Add 3 new case studies from recent projects. Update the skills section to include TypeScript and Next.js. Refresh the hero section copy.',
    category: 'Work',
    color: 'green',
    isImportant: false,
    isArchived: false,
    reminder: null,
    createdAt: '2026-08-03T11:00:00',
    updatedAt: '2026-08-03T11:00:00',
    createdBy: 'member-001',
  },
  {
    id: 'memory-004',
    title: 'Read about React Server Components',
    description:
      'Go through the official Next.js docs on RSC patterns. Understand the difference between server and client components and when to use each.',
    category: 'Learning',
    color: 'purple',
    isImportant: false,
    isArchived: false,
    reminder: null,
    createdAt: '2026-08-04T16:45:00',
    updatedAt: '2026-08-04T16:45:00',
    createdBy: 'member-003',
  },
  {
    id: 'memory-005',
    title: 'Project idea: AI Journal',
    description:
      'Build a journaling app where an AI summarizes your entries weekly and identifies recurring themes. Could use GPT-4 API + Supabase for storage.',
    category: 'Ideas',
    color: 'orange',
    isImportant: true,
    isArchived: false,
    reminder: null,
    createdAt: '2026-08-05T19:20:00',
    updatedAt: '2026-08-05T19:20:00',
    createdBy: 'member-002',
  },
  {
    id: 'memory-006',
    title: "Buy something for Mom's birthday",
    description:
      "Her birthday is August 22nd. She mentioned she'd love a new gardening kit or a spa voucher. Check Amazon and BookMyShow for options.",
    category: 'Personal',
    color: 'pink',
    isImportant: true,
    isArchived: false,
    reminder: '2026-08-20T09:00',
    createdAt: '2026-08-06T08:00:00',
    updatedAt: '2026-08-06T08:00:00',
    createdBy: 'member-001',
  },
  {
    id: 'memory-007',
    title: 'Grocery run this weekend',
    description:
      'Need: oat milk, sourdough bread, cherry tomatoes, Greek yogurt, almond butter, dark chocolate (70%+), and sparkling water.',
    category: 'Personal',
    color: 'green',
    isImportant: false,
    isArchived: false,
    reminder: '2026-08-09T10:00',
    createdAt: '2026-08-07T07:30:00',
    updatedAt: '2026-08-07T07:30:00',
    createdBy: 'member-003',
  },
  {
    id: 'memory-008',
    title: 'Microservices architecture talk',
    description:
      'Prepare a 20-minute internal tech talk on migrating monolith to microservices. Include real-world trade-offs and a demo diagram.',
    category: 'Work',
    color: 'blue',
    isImportant: false,
    isArchived: false,
    reminder: '2026-08-18T14:00',
    createdAt: '2026-08-07T10:15:00',
    updatedAt: '2026-08-07T10:15:00',
    createdBy: 'member-002',
  },
  {
    id: 'memory-009',
    title: 'Habit tracker app concept',
    description:
      'Minimalist habit tracker with streaks, weekly heatmaps, and gentle nudge notifications. Target: iOS + Android with React Native.',
    category: 'Ideas',
    color: 'purple',
    isImportant: false,
    isArchived: false,
    reminder: null,
    createdAt: '2026-08-07T13:00:00',
    updatedAt: '2026-08-07T13:00:00',
    createdBy: 'member-001',
  },
  {
    id: 'memory-010',
    title: 'Book dentist appointment',
    description:
      'Overdue by 6 months. Call City Dental Clinic — Dr. Anand. Phone: 98765-43210. Ask for a morning slot next week.',
    category: 'Personal',
    color: 'yellow',
    isImportant: false,
    isArchived: false,
    reminder: '2026-08-11T09:00',
    createdAt: '2026-08-08T08:45:00',
    updatedAt: '2026-08-08T08:45:00',
    createdBy: 'member-003',
  },
];

export const CATEGORY_COLORS: Record<string, string> = {
  Learning: 'bg-blue-100 text-blue-700',
  Work: 'bg-emerald-100 text-emerald-700',
  Personal: 'bg-pink-100 text-pink-700',
  Ideas: 'bg-orange-100 text-orange-700',
  Important: 'bg-amber-100 text-amber-700',
  Archived: 'bg-slate-100 text-slate-600',
};

export const NOTE_COLOR_MAP: Record<NoteColor, string> = {
  yellow: 'note-yellow',
  blue: 'note-blue',
  green: 'note-green',
  pink: 'note-pink',
  purple: 'note-purple',
  orange: 'note-orange',
};

export const NOTE_COLOR_OPTIONS: { value: NoteColor; label: string; bg: string }[] = [
  { value: 'yellow', label: 'Yellow', bg: 'bg-yellow-200' },
  { value: 'blue', label: 'Blue', bg: 'bg-blue-200' },
  { value: 'green', label: 'Green', bg: 'bg-green-200' },
  { value: 'pink', label: 'Pink', bg: 'bg-pink-200' },
  { value: 'purple', label: 'Purple', bg: 'bg-purple-200' },
  { value: 'orange', label: 'Orange', bg: 'bg-orange-200' },
];

export const CATEGORIES: Exclude<Category, 'All' | 'Archived'>[] = [
  'Learning',
  'Work',
  'Personal',
  'Ideas',
];