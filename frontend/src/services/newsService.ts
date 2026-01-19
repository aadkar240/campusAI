export interface NewsItem {
  id: string
  title: string
  company: string
  date: string
  category: string
  excerpt: string
}

const newsPool: NewsItem[] = [
  {
    id: '1',
    title: 'Google Announces 10,000 New Engineering Roles for 2024',
    company: 'Google',
    date: '2024-01-15',
    category: 'Tech Hiring',
    excerpt: 'Google plans to expand its engineering workforce with focus on AI and cloud computing roles.'
  },
  {
    id: '2',
    title: 'Microsoft Opens 5,000 Positions for Campus Recruits',
    company: 'Microsoft',
    date: '2024-01-14',
    category: 'Campus Hiring',
    excerpt: 'Microsoft targets fresh graduates for Azure, Office 365, and AI development teams.'
  },
  {
    id: '3',
    title: 'Amazon Hires 15,000 Software Engineers Across India',
    company: 'Amazon',
    date: '2024-01-13',
    category: 'Mass Hiring',
    excerpt: 'Amazon expands operations in India with major focus on e-commerce and AWS services.'
  },
  {
    id: '4',
    title: 'Meta Increases Campus Hiring by 40% This Year',
    company: 'Meta',
    date: '2024-01-12',
    category: 'Campus Hiring',
    excerpt: 'Meta ramps up hiring for VR, AR, and social media platform development.'
  },
  {
    id: '5',
    title: 'Apple Recruits 8,000 Engineers for New Product Lines',
    company: 'Apple',
    date: '2024-01-11',
    category: 'Product Development',
    excerpt: 'Apple focuses on hiring for iPhone, Mac, and upcoming AR device teams.'
  },
  {
    id: '6',
    title: 'TCS Plans to Hire 50,000 Freshers in 2024',
    company: 'TCS',
    date: '2024-01-10',
    category: 'Mass Hiring',
    excerpt: 'Tata Consultancy Services announces largest campus hiring drive in company history.'
  },
  {
    id: '7',
    title: 'Infosys Opens 30,000 Positions for Engineering Graduates',
    company: 'Infosys',
    date: '2024-01-09',
    category: 'Campus Hiring',
    excerpt: 'Infosys expands digital transformation and cloud services teams.'
  },
  {
    id: '8',
    title: 'Wipro Announces 25,000 New Jobs in Technology Sector',
    company: 'Wipro',
    date: '2024-01-08',
    category: 'Tech Hiring',
    excerpt: 'Wipro focuses on AI, cybersecurity, and enterprise solutions hiring.'
  },
  {
    id: '9',
    title: 'Accenture Hires 20,000 Professionals for Digital Services',
    company: 'Accenture',
    date: '2024-01-07',
    category: 'Digital Transformation',
    excerpt: 'Accenture expands digital consulting and technology implementation teams.'
  },
  {
    id: '10',
    title: 'IBM Recruits 12,000 Engineers for Cloud and AI Projects',
    company: 'IBM',
    date: '2024-01-06',
    category: 'AI & Cloud',
    excerpt: 'IBM strengthens Watson AI and hybrid cloud platform development.'
  },
  {
    id: '11',
    title: 'Oracle Opens 10,000 Positions for Database and Cloud Teams',
    company: 'Oracle',
    date: '2024-01-05',
    category: 'Cloud Services',
    excerpt: 'Oracle expands Oracle Cloud Infrastructure and database engineering teams.'
  },
  {
    id: '12',
    title: 'Adobe Hires 5,000 Creative and Engineering Professionals',
    company: 'Adobe',
    date: '2024-01-04',
    category: 'Creative Tech',
    excerpt: 'Adobe focuses on Creative Cloud and Experience Cloud platform development.'
  },
  {
    id: '13',
    title: 'Netflix Expands Engineering Team with 3,000 New Hires',
    company: 'Netflix',
    date: '2024-01-03',
    category: 'Streaming Tech',
    excerpt: 'Netflix strengthens content delivery and recommendation algorithm teams.'
  },
  {
    id: '14',
    title: 'Uber Recruits 7,000 Engineers for Mobility Solutions',
    company: 'Uber',
    date: '2024-01-02',
    category: 'Mobility Tech',
    excerpt: 'Uber expands engineering teams for ride-sharing and food delivery platforms.'
  },
  {
    id: '15',
    title: 'Flipkart Plans to Hire 15,000 Tech Professionals',
    company: 'Flipkart',
    date: '2024-01-01',
    category: 'E-commerce',
    excerpt: 'Flipkart strengthens technology teams for marketplace and logistics operations.'
  }
]

export function getRandomNews(count: number = 3): NewsItem[] {
  // Shuffle array and pick random items
  const shuffled = [...newsPool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export function getAllNews(): NewsItem[] {
  return newsPool
}
