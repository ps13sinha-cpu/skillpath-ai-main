import type { LinkedInProfile } from "@/types/profile";

// LinkedIn's API requires OAuth 2.0 and is extremely restrictive.
// In production, you'd need a backend with LinkedIn OAuth flow.
// For now, we simulate LinkedIn data based on the username provided.

export async function fetchLinkedInProfile(username: string): Promise<LinkedInProfile> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const hash = username.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const seed = (hash % 100) / 100;

  return {
    name: username.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    headline: [
      "Full Stack Developer | React & Node.js",
      "Software Engineer at Tech Corp",
      "Data Scientist | ML Engineer",
      "Backend Developer | Python & Go",
      "Frontend Engineer | React & TypeScript",
    ][Math.floor(seed * 5)],
    location: ["Bangalore, India", "Mumbai, India", "Delhi, India", "Hyderabad, India", "Pune, India"][Math.floor(seed * 5)],
    connections: Math.floor(200 + seed * 800),
    profileUrl: `https://linkedin.com/in/${username}`,
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${username}`,
    summary:
      "Passionate software developer with experience in building scalable applications. Strong background in computer science fundamentals and modern web technologies.",
    experience: [
      {
        title: "Software Development Engineer",
        company: ["Google", "Microsoft", "Amazon", "Meta", "Flipkart"][Math.floor(seed * 5)],
        duration: `${Math.floor(1 + seed * 3)} years`,
        location: "Bangalore, India",
        description: "Building and maintaining large-scale distributed systems.",
      },
      {
        title: "Software Developer Intern",
        company: ["TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra"][Math.floor(seed * 5)],
        duration: "6 months",
        location: "Hyderabad, India",
        description: "Developed features for enterprise applications using React and Spring Boot.",
      },
    ],
    education: [
      {
        school: ["IIT Delhi", "IIT Bombay", "NIT Trichy", "BITS Pilani", "VIT Vellore"][Math.floor(seed * 5)],
        degree: "Bachelor of Technology",
        field: "Computer Science and Engineering",
        years: "2019 - 2023",
      },
    ],
    skills: [
      { name: "JavaScript", endorsements: Math.floor(20 + seed * 50) },
      { name: "React", endorsements: Math.floor(15 + seed * 40) },
      { name: "Python", endorsements: Math.floor(18 + seed * 45) },
      { name: "Node.js", endorsements: Math.floor(12 + seed * 35) },
      { name: "TypeScript", endorsements: Math.floor(10 + seed * 30) },
      { name: "SQL", endorsements: Math.floor(14 + seed * 25) },
      { name: "Git", endorsements: Math.floor(16 + seed * 20) },
      { name: "Docker", endorsements: Math.floor(5 + seed * 15) },
      { name: "AWS", endorsements: Math.floor(8 + seed * 20) },
      { name: "System Design", endorsements: Math.floor(4 + seed * 12) },
    ],
    certifications: [
      { name: "AWS Cloud Practitioner", issuer: "Amazon", date: "2023" },
      { name: "Meta Frontend Developer", issuer: "Meta (Coursera)", date: "2022" },
    ].slice(0, Math.ceil(seed * 2 + 0.5)),
  };
}

export function calculateLinkedInScore(profile: LinkedInProfile): number {
  const connectionScore = Math.min(profile.connections / 500 * 20, 20);
  const experienceScore = Math.min(profile.experience.length * 15, 30);
  const skillScore = Math.min(profile.skills.length * 3, 25);
  const endorsementScore = Math.min(
    profile.skills.reduce((sum, s) => sum + s.endorsements, 0) / 100 * 10,
    15
  );
  const certScore = Math.min(profile.certifications.length * 5, 10);

  return Math.min(Math.round(connectionScore + experienceScore + skillScore + endorsementScore + certScore), 100);
}
