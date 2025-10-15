import { Avatar, Button } from "@mui/material";

const PopularUserCard = () => {
  return (
    <div className="flex items-center justify-between bg-black">
      {/* Left: Avatar + info */}
      <div className="flex items-center space-x-3">
        <Avatar sx={{ bgcolor: "#e74c3c", width: 40, height: 40 }}>R</Avatar>
        <div>
          <p className="text-sm font-semibold text-white">code with zosh</p>
          <p className="text-xs text-gray-400">@codewithzosh</p>
        </div>
      </div>

      {/* Right: Follow Button */}
      <Button
        variant="text"
        sx={{
          textTransform: "uppercase",
          color: "#3b82f6",
          fontWeight: 600,
          fontSize: "0.75rem",
          "&:hover": {
            color: "#60a5fa",
          },
        }}
      >
        Follow
      </Button>
    </div>
  );
};

export default PopularUserCard;
