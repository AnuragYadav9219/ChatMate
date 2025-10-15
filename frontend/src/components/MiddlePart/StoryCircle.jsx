import { Avatar } from "@mui/material";

const StoryCircle = () => {
    return (
        <div>
            <div className="flex flex-col items-center mr-4 cursor-pointer">
                <Avatar
                    sx={{ width: "5rem", height: "5rem" }}
                    src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
                />
                <p>CodeLike...</p>
            </div>
        </div>
    )
}

export default StoryCircle;