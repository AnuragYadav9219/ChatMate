import { Avatar, Box, Button, Tab, Tabs } from "@mui/material";
import React from "react";
import { useParams } from "react-router-dom";
import PostCard from "../../components/Post/PostCard";
import UserReelCard from "../../components/Reels/UserReelCard";
import Repost from "../../components/Reels/Repost";

const tabs = [
    { value: "posts", name: "Posts" },
    { value: "reels", name: "Reels" },
    { value: "saved", name: "Saved" },
    { value: "repost", name: "Repost" },
];

const dummyData = [1, 1, 1, 1];

 const reels = [
    {
      src: "/6016402-uhd_2160_4096_30fps.mp4",
      username: "@CodeLikeFun",
      likes: "1.2k",
    },
    {
      src: "/6016402-uhd_2160_4096_30fps.mp4",
      username: "@ReactMaster",
      likes: "980",
    },
  ];

const Profile = () => {
    const { id } = useParams();
    const [value, setValue] = React.useState("posts");

    const handleChange = (event, newValue) => setValue(newValue);

    return (
        <div className="w-full my-10 px-4 sm:px-10 bg-gradient-to-br from-gray-50 to-gray-200 dark:from-[#0d1117] dark:to-[#10141e] rounded-3xl shadow-xl overflow-hidden transition-all duration-300">

            {/* Cover Image */}
            <div className="relative w-full h-[14rem] sm:h-[18rem]">
                <img
                    src="https://images.pexels.com/photos/31044206/pexels-photo-31044206.jpeg"
                    alt="cover"
                    className="w-full h-full object-cover rounded-t-3xl brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent rounded-t-3xl"></div>
            </div>

            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-5 sm:gap-0 px-6 sm:px-10 -mt-16 relative z-10">
                <Avatar
                    src="https://images.pexels.com/photos/20716655/pexels-photo-20716655.jpeg"
                    sx={{ width: "8rem", height: "8rem" }}
                    className="border-4 border-white dark:border-slate-800 shadow-lg hover:scale-105 transition-transform"
                />
                <Button
                    variant="contained"
                    sx={{
                        borderRadius: "25px",
                        textTransform: "none",
                        background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)",
                        "&:hover": {
                            background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)",
                        },
                    }}
                >
                    Edit Profile
                </Button>
            </div>

            {/* User Info */}
            <div className="text-center sm:text-left mt-5 px-6 sm:px-10">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Code Like Fun</h1>
                <p className="text-slate-500">@CodeLikeFun</p>
            </div>

            {/* Stats */}
            <div className="flex justify-center sm:justify-start gap-6 text-gray-700 dark:text-gray-300 mt-3 px-6 sm:px-10">
                <span><b>41</b> Posts</span>
                <span><b>100</b> Followers</span>
                <span><b>5</b> Following</span>
            </div>

            {/* Bio */}
            <div className="px-6 sm:px-10 py-5 text-center sm:text-left text-gray-700 dark:text-slate-300 leading-relaxed">
                <p>
                    “Building cool things with React ⚛️ and sharing the journey with the world 🌍.
                    Passionate about code, coffee, and creativity ☕💻✨.”
                </p>
            </div>

            {/* Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="profile tabs"
                    variant="scrollable"   
                    scrollButtons="auto"
                    textColor="secondary"
                    indicatorColor="secondary"
                    sx={{
                        "& .MuiTab-root": {
                            color: "gray",
                            fontWeight: 500,
                            fontSize: "0.95rem",
                            textTransform: "none",
                        },
                        "& .Mui-selected": {
                            color: "#6366f1",
                            fontWeight: "bold",
                        },
                    }}
                >
                    {tabs.map((item) => (
                        <Tab key={item.value} value={item.value} label={item.name} />
                    ))}
                </Tabs>
            </Box>

            {/* Tab Content */}
            <div className="flex justify-center mt-10 pb-10">
                {value === "posts" && (
                    <div className="space-y-6 w-full sm:w-[80%] md:w-[70%]">
                        {dummyData.map((_, i) => (
                            <div key={i} className="rounded-2xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-300 dark:border-slate-700 p-4 hover:shadow-lg transition-all">
                                <PostCard />
                            </div>
                        ))}
                    </div>
                )}
                {value === "reels" && (
                    <div className="flex flex-wrap justify-center gap-4 w-full sm:w-[85%] my-5">
                        {reels.map((reel, i) => (
                            <div key={i} className="rounded-xl overflow-hidden hover:scale-[1.03] transition-all duration-300">
                                <UserReelCard
                                    src={reel.src}
                                    username={reel.username}
                                    likes={reel.likes}
                                />
                            </div>
                        ))}
                    </div>
                )}
                {value === "saved" && (
                    <div className="space-y-6 w-full sm:w-[80%] md:w-[70%]">
                        {dummyData.map((_, i) => (
                            <div key={i} className="rounded-2xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-300 dark:border-slate-700 p-4 hover:shadow-lg transition-all">
                                <PostCard />
                            </div>
                        ))}
                    </div>
                )}
                {value === "repost" && (
                    <div className="space-y-6 w-full sm:w-[80%] md:w-[70%]">
                        {dummyData.map((_, i) => (
                            <div key={i} className="rounded-2xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-300 dark:border-slate-700 p-4 hover:shadow-lg transition-all">
                                <Repost />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
