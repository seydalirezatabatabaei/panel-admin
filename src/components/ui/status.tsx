type StatusProps = {
  value: string | number;
  label: string;
};

function ProfileStatus({ value, label }: StatusProps) {
  return (
    <div className="flex-1 min-w-0">
      <div className="flex flex-col items-center px-2">
        <span className="text-lg font-bold text-black">{value}</span>
        <span className="text-xs text-slate-500 text-center">{label}</span>
      </div>
    </div>
  );
}

export default ProfileStatus;
