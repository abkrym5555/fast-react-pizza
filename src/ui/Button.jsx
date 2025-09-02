import { Link } from "react-router-dom";

function Button({ children, disabled, to, type }) {
  const base = `text-stone-800 bg-yellow-400 font-semibold inline-block 
             tracking-wide rounded-full uppercase hover:bg-yellow-300 
            transition-colors duration-300 focus:outline-none focus:bg-yellow-300 
            focus:ring focus:ring-yellow-300 focus:ring-offset-2
            disabled:cursor-not-allowed `;

  const styles = {
    primary: base + "md:px-6 md:py-4 px-4 py-3",
    small: base + "md:px-5 md:py-2.5 px-4 py-2 text-x5",
  };

  if (to)
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}

export default Button;
