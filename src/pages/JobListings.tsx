import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, MapPin, Clock, Building2, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Internship" | "Remote";
  salary: string;
  posted: string;
  platform: string;
  platformColor: string;
  skills: string[];
  match: number;
  url: string;
}

const allJobs: Job[] = [
  { id: 1, title: "ML Engineer", company: "Google", location: "Bangalore, India", type: "Full-time", salary: "₹25-40 LPA", posted: "2d ago", platform: "LinkedIn", platformColor: "bg-blue-500/10 text-blue-400 border-blue-500/20", skills: ["Python", "TensorFlow", "NLP"], match: 92, url: "#" },
  { id: 2, title: "Full Stack Developer", company: "Microsoft", location: "Hyderabad, India", type: "Full-time", salary: "₹18-30 LPA", posted: "1d ago", platform: "Naukri", platformColor: "bg-red-500/10 text-red-400 border-red-500/20", skills: ["React", "Node.js", "Azure"], match: 85, url: "#" },
  { id: 3, title: "Data Scientist Intern", company: "Amazon", location: "Remote", type: "Internship", salary: "₹50K/mo", posted: "3h ago", platform: "Internshala", platformColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", skills: ["Python", "SQL", "ML"], match: 88, url: "#" },
  { id: 4, title: "Backend Engineer", company: "Flipkart", location: "Bangalore, India", type: "Full-time", salary: "₹20-35 LPA", posted: "5d ago", platform: "Indeed", platformColor: "bg-purple-500/10 text-purple-400 border-purple-500/20", skills: ["Java", "Spring Boot", "Kafka"], match: 72, url: "#" },
  { id: 5, title: "DevOps Engineer", company: "Razorpay", location: "Pune, India", type: "Full-time", salary: "₹15-25 LPA", posted: "1w ago", platform: "LinkedIn", platformColor: "bg-blue-500/10 text-blue-400 border-blue-500/20", skills: ["Docker", "Kubernetes", "AWS"], match: 78, url: "#" },
  { id: 6, title: "Frontend Developer", company: "Swiggy", location: "Remote", type: "Remote", salary: "₹12-22 LPA", posted: "4d ago", platform: "Naukri", platformColor: "bg-red-500/10 text-red-400 border-red-500/20", skills: ["React", "TypeScript", "Tailwind"], match: 90, url: "#" },
  { id: 7, title: "AI Research Intern", company: "OpenAI", location: "Remote", type: "Internship", salary: "$5K/mo", posted: "6h ago", platform: "Glassdoor", platformColor: "bg-green-500/10 text-green-400 border-green-500/20", skills: ["Python", "PyTorch", "LLMs"], match: 95, url: "#" },
  { id: 8, title: "System Design Engineer", company: "Uber", location: "Hyderabad, India", type: "Full-time", salary: "₹30-50 LPA", posted: "2d ago", platform: "Indeed", platformColor: "bg-purple-500/10 text-purple-400 border-purple-500/20", skills: ["System Design", "Go", "gRPC"], match: 68, url: "#" },
  { id: 9, title: "Cloud Engineer", company: "Infosys", location: "Chennai, India", type: "Full-time", salary: "₹8-15 LPA", posted: "3d ago", platform: "Naukri", platformColor: "bg-red-500/10 text-red-400 border-red-500/20", skills: ["AWS", "Terraform", "Linux"], match: 74, url: "#" },
  { id: 10, title: "NLP Engineer", company: "Zoho", location: "Chennai, India", type: "Full-time", salary: "₹12-20 LPA", posted: "1d ago", platform: "LinkedIn", platformColor: "bg-blue-500/10 text-blue-400 border-blue-500/20", skills: ["NLP", "Python", "Transformers"], match: 82, url: "#" },
];

const platforms = ["All", "LinkedIn", "Naukri", "Indeed", "Internshala", "Glassdoor"];
const types = ["All", "Full-time", "Part-time", "Internship", "Remote"];

const JobListings = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filtered = allJobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || job.company.toLowerCase().includes(search.toLowerCase()) || job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchesPlatform = selectedPlatform === "All" || job.platform === selectedPlatform;
    const matchesType = selectedType === "All" || job.type === selectedType;
    return matchesSearch && matchesPlatform && matchesType;
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
            <div className="h-5 w-px bg-border" />
            <h1 className="text-lg font-bold">
              <span className="text-foreground">Path</span>
              <span className="text-gradient-primary">Forge</span>
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-black mb-1">
            <span className="text-gradient-primary">Job</span> Suggestions
          </h2>
          <p className="text-muted-foreground">Curated openings from top platforms matched to your profile</p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search jobs, companies, or skills..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-card border-border" />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Platform:</span>
              <div className="flex gap-1.5 flex-wrap">
                {platforms.map((p) => (
                  <button key={p} onClick={() => setSelectedPlatform(p)} className={`text-xs px-3 py-1 rounded-full border transition-colors ${selectedPlatform === p ? "bg-primary/10 text-primary border-primary/30" : "border-border text-muted-foreground hover:text-foreground"}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Type:</span>
              <div className="flex gap-1.5 flex-wrap">
                {types.map((t) => (
                  <button key={t} onClick={() => setSelectedType(t)} className={`text-xs px-3 py-1 rounded-full border transition-colors ${selectedType === t ? "bg-primary/10 text-primary border-primary/30" : "border-border text-muted-foreground hover:text-foreground"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Job Cards */}
        <div className="space-y-3">
          {filtered.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.04 }}
              className="group bg-gradient-card rounded-xl border border-border p-5 shadow-card hover:border-primary/30 transition-all cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-base font-bold text-foreground truncate">{job.title}</h3>
                    <Badge variant="outline" className={`text-[10px] px-2 py-0 shrink-0 ${job.platformColor}`}>{job.platform}</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Building2 className="h-3 w-3" />{job.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.posted}</span>
                    <Badge variant="outline" className="text-[10px] px-2 py-0 border-border">{job.type}</Badge>
                    <span className="font-semibold text-foreground">{job.salary}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.map((s) => (
                      <Badge key={s} variant="outline" className="text-[10px] px-2 py-0 border-primary/20 text-primary">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-center">
                    <span className={`text-lg font-black ${job.match >= 85 ? "text-green-400" : job.match >= 70 ? "text-yellow-400" : "text-orange-400"}`}>{job.match}%</span>
                    <p className="text-[10px] text-muted-foreground">Match</p>
                  </div>
                  <Button size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                    Apply <ExternalLink className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">No jobs match your filters.</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default JobListings;
