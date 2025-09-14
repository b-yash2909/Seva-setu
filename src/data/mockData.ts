import { Issue } from "../components/IssueCard";

export const mockIssues: Issue[] = [
  {
    id: "1",
    title: "Broken streetlight on Main Street",
    description: "The streetlight near the crosswalk has been out for weeks, creating a safety hazard for pedestrians crossing at night.",
    location: "Main Street & 5th Ave",
    category: "streetLight",
    votes: 45,
    status: "not-started",
    timestamp: "2 hours ago",
    isHot: true,
    isNew: true,
    isVerified: true,
    priority: "high",
    hasVoted: true,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    filerName: "Sarah Johnson",
    reporterId: "2",
    progressReports: []
  },
  {
    id: "2", 
    title: "Pothole causing vehicle damage",
    description: "Large pothole in the middle of Oak Avenue is damaging vehicles and creating dangerous driving conditions.",
    location: "Oak Avenue between 2nd & 3rd Street",
    category: "pothole",
    votes: 32,
    status: "in-process",
    timestamp: "1 day ago",
    isHot: true,
    isVerified: true,
    priority: "high",
    hasVoted: false,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    filerName: "Mike Rodriguez",
    reporterId: "3",
    progressReports: [
      {
        id: "1",
        message: "Work crew has been assigned and materials ordered. Work will begin next week.",
        timestamp: "6 hours ago",
        author: "City Administrator",
        media: []
      }
    ]
  },
  {
    id: "3",
    title: "Overflowing trash bins in Central Park",
    description: "Multiple trash bins are overflowing, attracting pests and creating an unsanitary environment for park visitors.",
    location: "Central Park - North Entrance",
    category: "garbageLitter",
    votes: 28,
    status: "not-started",
    timestamp: "3 hours ago",
    isNew: true,
    isVerified: true,
    priority: "medium",
    hasVoted: true,
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400&h=300&fit=crop",
    filerName: "Emily Chen",
    reporterId: "2",
    progressReports: []
  },
  {
    id: "4",
    title: "Graffiti on community center wall",
    description: "Vandalism on the south wall of the community center needs to be removed to maintain the building's appearance.",
    location: "Community Center - 123 Park Drive",
    category: "vandalism",
    votes: 15,
    status: "resolved",
    timestamp: "1 week ago",
    isVerified: true,
    priority: "low",
    hasVoted: true,
    filerName: "David Park",
    reporterId: "3",
    progressReports: [
      {
        id: "1",
        message: "Graffiti removal completed. Wall has been cleaned and repainted.",
        timestamp: "2 days ago",
        author: "Maintenance Team",
        media: ["https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop"]
      }
    ]
  },
  {
    id: "5",
    title: "Broken playground equipment",
    description: "The swing set at Riverside Park has broken chains and poses a safety risk to children.",
    location: "Riverside Park Playground", 
    category: "parks",
    votes: 38,
    status: "in-process",
    timestamp: "2 days ago",
    isHot: true,
    isVerified: true,
    priority: "high",
    hasVoted: false,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
    filerName: "Lisa Thompson",
    reporterId: "2",
    progressReports: [
      {
        id: "1",
        message: "Safety inspection completed. New swing chains have been ordered and will be installed this week.",
        timestamp: "1 day ago",
        author: "Parks Department",
        media: []
      }
    ]
  },
  {
    id: "6",
    title: "Blocked storm drain causing flooding",
    description: "Storm drain at the intersection is clogged with debris, causing water to pool during rain.",
    location: "Elm Street & Maple Avenue",
    category: "waterDrainage",
    votes: 22,
    status: "not-started",
    timestamp: "5 hours ago",
    isNew: true,
    isVerified: true,
    priority: "medium",
    hasVoted: false,
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop",
    filerName: "Robert Kim",
    reporterId: "2",
    progressReports: []
  },
  {
    id: "7",
    title: "Missing stop sign at school zone",
    description: "Stop sign was knocked down after last storm and hasn't been replaced, creating danger for school children.",
    location: "School Zone - Pine Street",
    category: "traffic",
    votes: 51,
    status: "not-started", 
    timestamp: "4 hours ago",
    isHot: true,
    isNew: true,
    isVerified: true,
    priority: "high",
    hasVoted: true,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
    filerName: "Maria Garcia",
    reporterId: "3",
    progressReports: []
  },
  {
    id: "8",
    title: "Overgrown vegetation blocking sidewalk",
    description: "Bushes and trees have grown onto the sidewalk, forcing pedestrians to walk in the street.",
    location: "Willow Lane - near house #456",
    category: "other",
    votes: 18,
    status: "resolved",
    timestamp: "3 days ago",
    isVerified: true,
    priority: "low",
    hasVoted: true,
    filerName: "James Wilson",
    reporterId: "2",
    progressReports: [
      {
        id: "1",
        message: "Vegetation trimmed and sidewalk cleared. Regular maintenance scheduled.",
        timestamp: "1 day ago",
        author: "Public Works",
        media: []
      }
    ]
  }
];