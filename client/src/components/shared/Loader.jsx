const Loader = () => {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <p className="text-gray-500 text-lg ">
        Loading...
      </p>
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default Loader;