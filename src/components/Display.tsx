type DisplayProps = {
  value: string;
};

const Display = ({ value }: DisplayProps) => {
  return (
    <div className="bg-black text-white text-right text-2xl p-4 mb-4 rounded">
      {value || "0"}
    </div>
  );
};

export default Display;
