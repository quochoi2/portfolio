interface Project {
  id: number;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  liveUrl: string;
  githubUrl: string;
  technologies: string[];
  features: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description:
      'Full-stack e-commerce website với đầy đủ tính năng từ browsing đến checkout, tích hợp payment gateway và admin dashboard.',
    longDescription:
      'Platform bán hàng được xây dựng với kiến trúc microservices, hỗ trợ đa ngôn ngữ và nhiều loại tiền tệ. Hệ thống bao gồm inventory management, order processing, real-time analytics và customer support integration.',
    image: '/images/dash.png',
    liveUrl: 'https://demo-store.vercel.app',
    githubUrl: 'https://github.com/yourname/ecommerce',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe', 'TailwindCSS'],
    features: [
      'Shopping cart',
      'Payment integration',
      'Admin dashboard',
      'Real-time inventory',
      'User authentication',
    ],
  },
  {
    id: 2,
    name: 'Task Management App',
    description:
      'Ứng dụng quản lý công việc với drag & drop interface, real-time collaboration và advanced filtering.',
    longDescription:
      'Task management system cho phép teams collaboration với features như assignment, due dates, priority levels, và progress tracking. Ứng dụng hỗ trợ real-time updates và file attachments.',
    image: '/images/dash.png',
    liveUrl: 'https://taskflow.vercel.app',
    githubUrl: 'https://github.com/yourname/taskapp',
    technologies: ['React', 'Express.js', 'Socket.io', 'PostgreSQL', 'Redis'],
    features: [
      'Drag & drop',
      'Real-time updates',
      'Team collaboration',
      'File sharing',
      'Progress tracking',
    ],
  },
  {
    id: 3,
    name: 'Crypto Dashboard',
    description:
      'Real-time cryptocurrency tracking dashboard với interactive charts và portfolio management.',
    longDescription:
      'Dashboard theo dõi cryptocurrency với data từ multiple exchanges, cung cấp portfolio tracking, price alerts, và technical analysis tools. Hỗ trợ multiple watchlists và historical data analysis.',
    image: '/images/dash.png',
    liveUrl: 'https://crypto-tracker.vercel.app',
    githubUrl: 'https://github.com/yourname/crypto-dash',
    technologies: ['Vue.js', 'Chart.js', 'CoinGecko API', 'Vuetify', 'WebSocket'],
    features: [
      'Real-time data',
      'Interactive charts',
      'Portfolio tracking',
      'Price alerts',
      'Multiple exchanges',
    ],
  },
];
