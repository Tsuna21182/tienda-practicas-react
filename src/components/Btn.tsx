type BtnProps = {
  onClick: () => void;
  name: string;
  className: string;
};

function Btn({ onClick, name, className }: BtnProps) {
  return (
    <button
      className={`transition-colors duration-300 cursor-pointer ${className}`}
      onClick={onClick}
    >
      {name}
    </button>
  );
}

export default Btn;
