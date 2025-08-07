export interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
  isPrivate?: boolean;
  unread?: number;
  activeUsers?: number;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  members: number;
  channels: Channel[];
}

export interface MessageReaction {
  emoji: string;
  users: Array<{
    id: string;
    name: string;
  }>;
  count: number;
}

export interface Message {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    type: 'human' | 'claude' | 'agent';
  };
  timestamp: string;
  channelId: string;
  reactions?: MessageReaction[];
}

export interface RecentUser {
  id: string;
  name: string;
  status: 'online' | 'away' | 'offline';
  avatar: string;
}

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'LaunchDB',
    color: 'bg-blue-500',
    members: 12,
    channels: [
      { id: 'c1', name: 'general', type: 'text', unread: 3 },
      { id: 'c2', name: 'development', type: 'text', unread: 1 },
      { id: 'c3', name: 'design-review', type: 'text' },
      { id: 'c4', name: 'bugs', type: 'text' },
    ],
  },
  {
    id: '2',
    name: 'Wisdom Network',
    color: 'bg-purple-500',
    members: 8,
    channels: [
      { id: 'c6', name: 'general', type: 'text' },
      { id: 'c7', name: 'api-development', type: 'text', unread: 2 },
      { id: 'c8', name: 'database', type: 'text' },
      { id: 'c9', name: 'infrastructure', type: 'text' },
    ],
  },
];

export const mockRecentUsers: RecentUser[] = [
  { id: 'u1', name: 'Sarah Chen', status: 'online', avatar: 'SC' },
  { id: 'u2', name: 'Alex Rodriguez', status: 'away', avatar: 'AR' },
  { id: 'u3', name: 'Mike Johnson', status: 'online', avatar: 'MJ' },
  { id: 'u4', name: 'Emma Davis', status: 'offline', avatar: 'ED' },
];

export const mockMessages: Message[] = [
  {
    id: 'm1',
    content: "Hey team! I've finished implementing the new authentication flow. Can someone review the PR?",
    author: {
      name: 'Sarah Chen',
      avatar: '👩‍💻',
      type: 'human',
    },
    timestamp: '9:42 AM',
    channelId: 'c2',
    reactions: [
      {
        emoji: '👍',
        users: [{ id: 'u2', name: 'Alex Rodriguez' }, { id: 'u3', name: 'Mike Johnson' }],
        count: 2
      },
      {
        emoji: '🚀',
        users: [{ id: 'current-user', name: 'You' }],
        count: 1
      }
    ],
  },
  {
    id: 'm2',
    content: "I can take a look at the PR. I'll analyze the security patterns and provide feedback on the implementation.",
    author: {
      name: 'Claude',
      avatar: '🤖',
      type: 'claude',
    },
    timestamp: '9:43 AM',
    channelId: 'c2',
    reactions: [
      {
        emoji: '❤️',
        users: [{ id: 'u1', name: 'Sarah Chen' }],
        count: 1
      }
    ],
  },
  {
    id: 'm3',
    content: "Thanks Claude! Also, I noticed some performance issues with the login endpoint. The response time is around 2.5 seconds.",
    author: {
      name: 'Sarah Chen',
      avatar: '👩‍💻',
      type: 'human',
    },
    timestamp: '9:45 AM',
    channelId: 'c2',
  },
  {
    id: 'm4',
    content: "That's definitely too slow for a good user experience. Let me analyze the authentication flow. Common bottlenecks include:\n\n• Database query optimization\n• Token generation complexity\n• External API calls\n• Middleware overhead\n\nCould you share the current implementation details?",
    author: {
      name: 'Claude',
      avatar: '🤖',
      type: 'claude',
    },
    timestamp: '9:46 AM',
    channelId: 'c2',
  },
  {
    id: 'm5',
    content: "Good morning everyone! 🌅 Ready for another day of shipping code?",
    author: {
      name: 'Alex Rodriguez',
      avatar: '👨‍💼',
      type: 'human',
    },
    timestamp: '9:47 AM',
    channelId: 'c1',
    reactions: [
      {
        emoji: '☀️',
        users: [{ id: 'u1', name: 'Sarah Chen' }, { id: 'u3', name: 'Mike Johnson' }, { id: 'current-user', name: 'You' }],
        count: 3
      },
      {
        emoji: '💪',
        users: [{ id: 'u4', name: 'Emma Davis' }],
        count: 1
      }
    ],
  },
  {
    id: 'm6',
    content: "Morning Alex! I'm excited to work on the new feature dashboard today. The designs look fantastic!",
    author: {
      name: 'Monitoring Agent',
      avatar: '📊',
      type: 'agent',
    },
    timestamp: '9:48 AM',
    channelId: 'c1',
  },
  {
    id: 'm7',
    content: "I've been monitoring our deployment metrics and everything looks healthy. The new caching layer is performing excellently - 40% reduction in API response times! 🚀",
    author: {
      name: 'DevOps Agent',
      avatar: '⚙️',
      type: 'agent',
    },
    timestamp: '9:50 AM',
    channelId: 'c7',
    reactions: [
      {
        emoji: '🎉',
        users: [{ id: 'u1', name: 'Sarah Chen' }, { id: 'u2', name: 'Alex Rodriguez' }],
        count: 2
      },
      {
        emoji: '🔥',
        users: [{ id: 'current-user', name: 'You' }],
        count: 1
      }
    ],
  },
];