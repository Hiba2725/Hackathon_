export default function Template2({ resume }) {
  return (
    <div className="border-l-8 border-indigo-600 p-6 rounded shadow-md bg-gray-50 text-black">
      <h2 className="text-xl font-bold mb-1 uppercase">{resume.name || "Jane Doe"}</h2>
      <p className="text-sm text-gray-700">{resume.email || "jane@example.com"}</p>
      <p className="text-sm text-gray-700 mb-4">{resume.phone || "987-654-3210"}</p>
      <h4 className="font-semibold mb-1">Summary</h4>
      <p>{resume.summary || "Passionate developer and lifelong learner."}</p>
    </div>
  );
}
