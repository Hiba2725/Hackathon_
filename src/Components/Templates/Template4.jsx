export default function Template4({ resume }) {
  return (
    <div className="p-6 rounded shadow-lg bg-black text-white">
      <h2 className="text-2xl font-bold mb-1">{resume.name || "Chris Johnson"}</h2>
      <p>{resume.email || "chris@example.com"}</p>
      <p className="mb-4">{resume.phone || "111-222-3333"}</p>
      <h4 className="font-semibold mb-1">Summary</h4>
      <p>{resume.summary || "Professional with a strong track record."}</p>
    </div>
  );
}
