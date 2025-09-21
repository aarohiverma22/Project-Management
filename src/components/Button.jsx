const Button = ({ children, ...props }) => {
  return (
    <div>
      <button
        className="px-4 py-2 bg-stone-700 hover:bg-stone-600 text-stone-50 "
        {...props}
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
