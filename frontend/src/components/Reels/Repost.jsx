const Repost = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-300 dark:border-slate-700 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer">
      <img
        src="https://images.pexels.com/photos/33758195/pexels-photo-33758195.jpeg"
        alt="Repost"
        className="w-full h-[18rem] object-cover"
      />

      <div className="p-3 text-sm sm:text-base text-gray-700 dark:text-gray-300">
        <p className="font-medium">Reposted from @designverse</p>
        <p className="text-slate-500 text-sm mt-1">
          “Captured the perfect golden hour ✨ #PhotographyGoals”
        </p>
      </div>
    </div>
  );
};

export default Repost;
