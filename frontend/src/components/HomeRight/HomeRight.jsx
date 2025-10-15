import { Box, Card, Typography } from "@mui/material";
import SearchUser from "../SearchUser/SearchUser";
import PopularUserCard from "./PopularUserCard";
import { blue } from "@mui/material/colors";

const popularUser = [1, 1, 1, 1, 1];

const HomeRight = () => {
  return (
    <div className="pr-5">
      <SearchUser />

      <Card
        sx={{
          backgroundColor: "#000", 
          borderRadius: 3,
          boxShadow: "none", 
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            px: 1,
            py: 1,
            backgroundColor: "#000", // black header background
            borderRadius: "8px",
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.95rem",
            }}
          >
            Suggestions for you
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: blue[400],
              cursor: "pointer",
              fontWeight: 500,
              fontSize: "0.85rem",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            View All
          </Typography>
        </Box>

        {/* User List */}
        <div className="space-y-6">
          {popularUser.map((_, index) => (
            <PopularUserCard key={index} />
          ))}
        </div>
      </Card>
    </div>
  );
};

export default HomeRight;
