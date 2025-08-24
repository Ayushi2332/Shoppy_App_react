const Loader = ({ type }) => {
  const getImageSizeClass = () => {
    if (type === "Product") return "w-150 h-150"; // Bigger for Product
    return "w-60 h-80"; // Default size
  };

  const getImageSrc = () => {
    if (type === "Cart")
      return "https://media.tenor.com/Jwa4vbfY390AAAAM/going-shopping-shopping.gif";
    if (type === "Product")
      return "https://img.pikbest.com/png-images/20190918/cartoon-snail-loading-loading-gif-animation_2734139.png!bw700";
    return "https://miro.medium.com/v2/resize:fit:978/0*JeAUeQMcb2TcNDvN.gif";
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="flex flex-col items-center space-y-4">
        <img
          src={getImageSrc()}
          alt="Loading..."
          className={`${getImageSizeClass()} object-contain`}
        />
        <h1 className="text-xl font-semibold text-gray-700 animate-pulse">
          {type !== "Product" && "Loading, please wait..."}
        </h1>
      </div>
    </div>
  );
};

export default Loader;
