export default function Input({
  placeholder,
  type,
  onChange,
  value,
}: {
  placeholder: string;
  type: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      value={value}
      className="border p-2 border-gray-200 rounded-lg placeholder:text-sm focus:ring-none focus:border-primary outline-none"
    />
  );
}
