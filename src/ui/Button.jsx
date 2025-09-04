import { Link } from "react-router-dom";

function Button({ children, disabled, to, type, onClick }) {
  const base = `text-stone-800 text-sm bg-yellow-400 font-semibold inline-block 
             tracking-wide rounded-full uppercase hover:bg-yellow-300 
            transition-colors duration-300 focus:outline-none focus:bg-yellow-300 
            focus:ring focus:ring-yellow-300 focus:ring-offset-2
            disabled:cursor-not-allowed `;

  const styles = {
    primary: base + "md:px-6 md:py-4 px-4 py-3",
    small: base + "md:px-5 md:py-2.5 px-4 py-2 text-x5",
    round: base + "md:px-3.5 md:py-2 px-2.5 py-1 text-sm",

    secondary: `text-stone-400  text-sm font-semibold inline-block border-2 border-stone-300
             tracking-wide rounded-full uppercase hover:bg-stone-300 hover:text-stone-800 focus:text-stone-800 
            transition-colors duration-300 focus:outline-none focus:bg-stone-300 
            focus:ring focus:ring-stone-200 focus:ring-offset-2
            disabled:cursor-not-allowed md:px-6 md:py-3.5 px-4 py-2.5 `,
  };

  if (to)
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  if (onClick)
    return (
      <button disabled={disabled} onClick={onClick} className={styles[type]}>
        {children}
      </button>
    );
  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}

export default Button;
