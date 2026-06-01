 import { useState } from "react";
import api from "./services/api";

function App() {
  const [files, setFiles] = useState([]);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleUpload = async () => {
    const formData = new FormData();

    for (let file of files) {
      formData.append("resumes", file);
    }

    try {
      const response = await api.post(
        "/api/resumes/upload",
        formData
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    }
  };

  const handleJDSubmit = async () => {
    try {
      const response = await api.post(
        "/api/jd/submit",
        {
          jobDescription,
        }
      );

      alert(response.data.message);
    } catch (error) {
      console.error(error);
      alert("Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-6">
        Resume Screener
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-2xl">
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="mb-4"
        />

        <button
          onClick={handleUpload}
          className="bg-black text-white px-6 py-2 rounded w-full"
        >
          Upload Resume
        </button>

        <textarea
          placeholder="Paste Job Description Here"
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
          className="border p-3 rounded h-40 w-full mt-4"
        />

        <button
          onClick={handleJDSubmit}
          className="bg-blue-600 text-white px-6 py-2 rounded w-full mt-3"
        >
          Submit JD
        </button>
      </div>

      {result && (
        <div className="bg-white shadow-lg rounded-xl p-6 mt-6 w-full max-w-2xl">
          <h2 className="text-2xl font-bold mb-4">
            Screening Result
          </h2>

          <p className="mb-2">
            <strong>Candidate:</strong>{" "}
            {result.candidate}
          </p>

          <p className="mb-4">
            <strong>Match Score:</strong>{" "}
            {result.score}%
          </p>

          <div className="mb-4">
            <h3 className="font-semibold mb-2">
              Matched Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {result.matchedSkills?.map(
                (skill) => (
                  <span
                    key={skill}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">
              Missing Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {result.missingSkills?.map(
                (skill) => (
                  <span
                    key={skill}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;