export default function Template3({ resume }) {
  return (
    <div className="p-6 rounded-xl shadow bg-gradient-to-r from-purple-200 to-pink-200 text-black">
      <h2 className="text-2xl font-bold mb-1">{resume.name || "Alex Smith"}</h2>
      <p>{resume.email || "alex@example.com"} | {resume.phone || "555-123-4567"}</p>
      <p className="mb-4">{resume.address || "456 Elm St, Town"}</p>
      <h4 className="font-semibold mb-1">Summary</h4>
      <p>{resume.summary || "Creative and dedicated professional."}</p>
    </div>
  );
}
