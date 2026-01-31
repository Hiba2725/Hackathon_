

export default function Template1({ resume }) {
  return (
    <div className="border p-6 rounded shadow-lg bg-white text-black">
      <h2 className="text-2xl font-bold mb-1">{resume.name || "John Doe"}</h2>
      <p className="text-sm text-gray-600">
        {resume.email || "john@example.com"} | {resume.phone || "123-456-7890"}
      </p>
      <p className="text-sm text-gray-600 mb-4">{resume.address || "123 Main St, City"}</p>
      <h4 className="font-semibold mb-1">Summary</h4>
      <p>{resume.summary || "A motivated professional eager to learn and grow."}</p>
    </div>
  );
}
