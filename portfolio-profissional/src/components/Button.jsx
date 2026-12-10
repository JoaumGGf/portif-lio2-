
function Button({ children, onClick, variant = "primary" }) {
  const styles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-slate-700 hover:bg-slate-800 text-white",
  };

  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-5 py-2 font-semibold transition ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;
