export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "DeveloperWeek New York 2026",
    image: "/images/event1.png",
    slug: "developerweek-newyork-2026",
    location: "New York City, NY, USA",
    date: "June 9 - 10, 2026",
    time: "9:00 AM - 6:00 PM EDT",
  },
  {
    title: "React Summit 2026",
    image: "/images/event2.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "June 12 & 16, 2026",
    time: "9:00 AM - 5:30 PM CEST",
  },
  {
    title: "Web Summit 2026",
    image: "/images/event3.png",
    slug: "web-summit-2026",
    location: "Lisbon, Portugal",
    date: "November 9 - 12, 2026",
    time: "8:00 AM - 7:00 PM WET",
  },
  {
    title: "NVIDIA GTC 2026",
    image: "/images/event4.png",
    slug: "nvidia-gtc-2026",
    location: "San Jose, CA, USA",
    date: "March 16 - 19, 2026",
    time: "8:00 AM - 6:00 PM PST",
  },
  {
    title: "AI Hackathon 2026",
    image: "/images/event5.png",
    slug: "ai-hackathon-2026",
    location: "San Francisco, CA, USA (Hybrid)",
    date: "May 17, 2026",
    time: "10:00 AM - 10:00 PM PDT",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event6.png",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "May 20 - 21, 2026",
    time: "10:00 AM - 5:00 PM PDT",
  },
];
