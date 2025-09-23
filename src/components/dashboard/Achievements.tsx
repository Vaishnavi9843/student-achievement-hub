import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";

// ✅ Define the type for each achievement
type Achievement = {
  title: string;
  description: string;
  verified: boolean;
  certificateName?: string;
};

const Achievements = () => {
  // Modal open/close
  const [open, setOpen] = useState(false);

  // Form inputs
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [certificate, setCertificate] = useState<File | null>(null);

  // Achievements list
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      title: "Academic Excellence Award",
      description: "Awarded for outstanding academic performance in Fall 2023.",
      verified: true,
    },
    {
      title: "Hackathon Winner",
      description: "First place in the Smart City Solutions Hackathon 2023.",
      verified: true,
    },
    {
      title: "Dean's List Honoree",
      description: "Recognized for high scholastic achievement.",
      verified: true,
    },
  ]);

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertificate(e.target.files[0]);
    }
  };

  // Handle form submit
  const handleAddAchievement = () => {
    if (!title || !description || !certificate) {
      toast({
        title: "Please fill in all fields and upload a certificate.",
        variant: "destructive",
      });
      return;
    }

    const newAchievement: Achievement = {
      title,
      description,
      verified: false, // Default to pending
      certificateName: certificate.name,
    };

    setAchievements([...achievements, newAchievement]);

    // Reset form
    setTitle("");
    setDescription("");
    setCertificate(null);
    setOpen(false);

    toast({
      title: "Achievement submitted for verification.",
      description: "Your mentor will review and verify the submission.",
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Achievements</h1>
      <p className="text-muted-foreground mb-6">
        This section will showcase all your verified achievements, academic
        awards, and recognitions.
      </p>

      {/* Achievements grid */}
      <div className="flex gap-4 flex-wrap mb-6">
        {achievements.map((item, index) => (
          <div
            key={index}
            className="bg-card p-4 rounded-lg shadow w-64 border border-border"
          >
            <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground mb-2">
              {item.description}
            </p>

            {/* Badge */}
            <span
              className={`text-xs font-medium px-2 py-1 rounded ${
                item.verified
                  ? "text-purple-700 bg-purple-100"
                  : "text-yellow-700 bg-yellow-100"
              }`}
            >
              {item.verified ? "Verified" : "Verification Pending"}
            </span>

            {/* Certificate name */}
            {item.certificateName && (
              <p className="text-xs text-muted-foreground mt-2 truncate">
                📄 {item.certificateName}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Add button */}
      <Button onClick={() => setOpen(true)}>Add New Achievement</Button>

      {/* Add Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Academic Achievement</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              placeholder="Achievement Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
            />
            {certificate && (
              <p className="text-sm text-muted-foreground">
                Selected file: {certificate.name}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button onClick={handleAddAchievement}>
              Submit for Verification
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Achievements;
