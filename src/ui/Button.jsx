import { Link } from "react-router-dom";

function Button({ children, disabled, to }) {
  const className = `text-stone-800 bg-yellow-400 font-semibold inline-block 
            px-3 py-4 tracking-wide rounded-full uppercase hover:bg-yellow-300 
            transition-colors duration-300 focus:outline-none focus:bg-yellow-300 
            focus:ring focus:ring-yellow-300 focus:ring-offset-2
            disabled:cursor-not-allowed sm:px-6 sm:py-4`;

  if (to)
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  return (
    <button disabled={disabled} className={className}>
      {children}
    </button>
  );
}

export default Button;
