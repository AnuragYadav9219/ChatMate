import { Avatar, Card, IconButton, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import StoryCircle from "./StoryCircle";
import ImageIcon from "@mui/icons-material/Image";
import VideocamIcon from "@mui/icons-material/Videocam";
import ArticleIcon from "@mui/icons-material/Article";
import PostCard from "../Post/PostCard";

const story = [1, 1, 2, 1, 1, 1, 1, 1]; 
const posts = [1, 1, 1, 1, 1];

const MiddlePart = () => {
  const handleOpenCreatePostModel = () => {
    console.log("Open Post Model...");
  };

  return (
    <div className="px-10 text-white">
      
      {/* Story Section */}
      <section
        className="flex items-center p-4 bg-[#0a0a0a] rounded-2xl shadow-md overflow-x-auto no-scrollbar space-x-4"
      >
        {/* New Story */}
        <div className="flex flex-col items-center cursor-pointer">
          <Avatar
            sx={{
              width: "5rem",
              height: "5rem",
              bgcolor: "#1e40af",
              transition: "0.3s",
              "&:hover": { bgcolor: "#2563eb" },
            }}
          >
            <AddIcon sx={{ fontSize: "2.5rem" }} />
          </Avatar>
          <Typography variant="body2" sx={{ mt: 1, color: "#bdbdbd" }}>
            New
          </Typography>
        </div>

        {/* Existing Stories */}
        {story.map((_, index) => (
          <StoryCircle key={index} />
        ))}
      </section>

      {/* Create Post Card */}
      <Card
        sx={{
          backgroundColor: "#0f0f0f",
          borderRadius: "1rem",
          mt: 4,
          p: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
        }}
      >
        {/* Input Area */}
        <div className="flex items-center gap-3">
          <Avatar sx={{ width: 45, height: 45, bgcolor: "#1e3a8a" }}>U</Avatar>
          <input
            readOnly
            placeholder="What's on your mind?"
            className="w-full outline-none bg-transparent text-gray-300 px-4 py-2 rounded-full border border-[#2f2f2f] focus:border-[#3b82f6] transition"
            type="text"
          />
        </div>

        {/* Post Options */}
        <div className="flex justify-between md:justify-evenly mt-4 flex-wrap">
          {[
            { icon: <ImageIcon />, label: "Media", color: "#60a5fa" },
            { icon: <VideocamIcon />, label: "Video", color: "#22c55e" },
            { icon: <ArticleIcon />, label: "Write Article", color: "#facc15" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition"
              onClick={handleOpenCreatePostModel}
            >
              <IconButton sx={{ color: item.color }}>{item.icon}</IconButton>
              <Typography
                variant="body2"
                sx={{ color: "#e5e7eb", fontWeight: 500 }}
              >
                {item.label}
              </Typography>
            </div>
          ))}
        </div>
      </Card>

      {/* Posts Section */}
      <div className="mt-6 space-y-6">
        {posts.map((_, index) => (
          <PostCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default MiddlePart;