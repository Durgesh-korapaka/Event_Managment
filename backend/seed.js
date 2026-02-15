require("dotenv").config();
const mongoose = require("mongoose");
const Event = require("./models/Event");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ DB Connection Failed", error);
    process.exit(1);
  }
};

const sampleEvents = [
  {
    eventName: "Startup Networking Meetup",
    organizer: "Startup Circle",
    location: "Bangalore",
    date: new Date("2026-04-10T17:00:00.000Z"),
    description: "Meet founders and investors in this exclusive networking session. Connect with like-minded entrepreneurs and industry leaders.",
    capacity: 150,
    availableSeats: 150,
    category: "Business",
    tags: ["startup", "networking", "entrepreneurs"]
  },
  {
    eventName: "AI & ML Summit",
    organizer: "AI Forum",
    location: "Chennai",
    date: new Date("2026-05-05T09:00:00.000Z"),
    description: "Explore the future of Artificial Intelligence and Machine Learning. Learn from industry experts and researchers.",
    capacity: 300,
    availableSeats: 300,
    category: "Technology",
    tags: ["ai", "machine learning", "data", "tech"]
  },
  {
    eventName: "Web Development Workshop",
    organizer: "Code Academy",
    location: "Mumbai",
    date: new Date("2026-03-20T10:00:00.000Z"),
    description: "Hands-on workshop covering modern web development with React, Node.js, and MongoDB. Perfect for beginners and intermediate developers.",
    capacity: 80,
    availableSeats: 45,
    category: "Education",
    tags: ["web development", "react", "nodejs", "programming"]
  },
  {
    eventName: "Cloud Architecture Conference",
    organizer: "Cloud Experts Group",
    location: "Delhi",
    date: new Date("2026-06-15T08:30:00.000Z"),
    description: "Deep dive into cloud architecture and best practices. Learn from AWS, Azure, and GCP specialists.",
    capacity: 200,
    availableSeats: 200,
    category: "Technology",
    tags: ["cloud", "aws", "azure", "gcp", "architecture"]
  },
  {
    eventName: "Digital Marketing Bootcamp",
    organizer: "MarketPro",
    location: "Hyderabad",
    date: new Date("2026-03-15T09:00:00.000Z"),
    description: "Comprehensive bootcamp covering SEO, social media, content marketing, and analytics. Launch your marketing career.",
    capacity: 100,
    availableSeats: 25,
    category: "Marketing",
    tags: ["marketing", "seo", "social media", "digital"]
  },
  {
    eventName: "Blockchain & Crypto Summit",
    organizer: "Crypto Alliance",
    location: "Pune",
    date: new Date("2026-04-22T14:00:00.000Z"),
    description: "Discover blockchain technology and cryptocurrency opportunities. Featuring talks from industry pioneers.",
    capacity: 250,
    availableSeats: 250,
    category: "Finance",
    tags: ["blockchain", "cryptocurrency", "web3", "fintech"]
  },
  {
    eventName: "UX/UI Design Masterclass",
    organizer: "Design Studios",
    location: "Bangalore",
    date: new Date("2026-05-18T10:00:00.000Z"),
    description: "Master modern design principles and tools. Learn from award-winning designers and create stunning user experiences.",
    capacity: 60,
    availableSeats: 18,
    category: "Design",
    tags: ["ux design", "ui design", "figma", "design thinking"]
  },
  {
    eventName: "DevOps & Containerization",
    organizer: "DevOps Labs",
    location: "Gurugram",
    date: new Date("2026-03-25T11:00:00.000Z"),
    description: "Learn Docker, Kubernetes, and modern DevOps practices. Build scalable and reliable systems.",
    capacity: 120,
    availableSeats: 120,
    category: "Technology",
    tags: ["devops", "docker", "kubernetes", "ci/cd"]
  },
  {
    eventName: "Cybersecurity Awareness Session",
    organizer: "SecureCode",
    location: "Chennai",
    date: new Date("2026-04-05T15:00:00.000Z"),
    description: "Understand cyber threats and protection strategies. Essential for developers and IT professionals.",
    capacity: 180,
    availableSeats: 0,
    category: "Security",
    tags: ["cybersecurity", "security", "hacking prevention", "compliance"]
  },
  {
    eventName: "Data Science & Analytics Conference",
    organizer: "Data Minds",
    location: "Bangalore",
    date: new Date("2026-05-25T09:00:00.000Z"),
    description: "Explore data science techniques, analytics tools, and real-world applications. Interactive sessions with data experts.",
    capacity: 200,
    availableSeats: 75,
    category: "Data Science",
    tags: ["data science", "analytics", "python", "data visualization"]
  },
  {
    eventName: "Mobile App Development Summit",
    organizer: "Mobile First",
    location: "Delhi",
    date: new Date("2026-04-28T10:30:00.000Z"),
    description: "Build amazing mobile apps with Flutter and React Native. Learn from mobile development experts.",
    capacity: 150,
    availableSeats: 150,
    category: "Technology",
    tags: ["mobile", "flutter", "react native", "ios", "android"]
  },
  {
    eventName: "Product Management Forum",
    organizer: "PM Community",
    location: "Mumbai",
    date: new Date("2026-06-10T14:00:00.000Z"),
    description: "Strategic insights into product management. Connect with product leaders and learn best practices.",
    capacity: 120,
    availableSeats: 40,
    category: "Business",
    tags: ["product management", "strategy", "leadership", "innovation"]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing events
    await Event.deleteMany({});
    console.log("🗑️  Cleared existing events");

    // Insert new events
    const insertedEvents = await Event.insertMany(sampleEvents);
    console.log(`✅ Successfully added ${insertedEvents.length} events to the database`);

    // Display added events
    console.log("\n📋 Added Events:");
    insertedEvents.forEach((event, index) => {
      console.log(`${index + 1}. ${event.eventName} - ${event.location}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
