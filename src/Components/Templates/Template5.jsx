export default function Template5({ resume }) {
  return (
    <div className="p-6 rounded shadow-md border-2 border-gray-800 bg-yellow-50 text-black">
      <h2 className="text-2xl font-bold mb-1">{resume.name || "Morgan Lee"}</h2>
      <p>{resume.email || "morgan@example.com"} | {resume.phone || "999-888-7777"}</p>
      <p className="mb-4">{resume.address || "789 Oak St, City"}</p>
      <h4 className="font-semibold mb-1">Summary</h4>
      <p>{resume.summary || "Ambitious professional seeking growth opportunities."}</p>
    </div>
  );
}
