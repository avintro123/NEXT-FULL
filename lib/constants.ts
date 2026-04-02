export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "Google I/O 2025",
    image: "/images/event1.png",
    slug: "google-io-2025",
    location: "Shoreline Amphitheatre, Mountain View, CA",
    date: "May 20, 2025",
    time: "10:00 AM PDT",
  },
  {
    title: "GitHub Universe 2025",
    image: "/images/event2.png",
    slug: "github-universe-2025",
    location: "The Regency Ballroom, San Francisco, CA",
    date: "October 28, 2025",
    time: "09:00 AM PDT",
  },
  {
    title: "React Summit 2025",
    image: "/images/event3.png",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands",
    date: "June 13, 2025",
    time: "09:30 AM CEST",
  },
  {
    title: "Hack the North 2025",
    image: "/images/event4.png",
    slug: "hack-the-north-2025",
    location: "University of Waterloo, Ontario, Canada",
    date: "September 12, 2025",
    time: "05:00 PM EDT",
  },
  {
    title: "AWS re:Invent 2025",
    image: "/images/event5.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas Convention Center, Las Vegas, NV",
    date: "December 1, 2025",
    time: "08:00 AM PST",
  },
  {
    title: "ViteConf 2025",
    image: "/images/event6.png",
    slug: "viteconf-2025",
    location: "Online (Global)",
    date: "October 9, 2025",
    time: "10:00 AM CEST",
  },
];
