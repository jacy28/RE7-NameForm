import React, { useState } from "react";

const NameForm = () => {
    const [name, setName] = useState("");
    const [submittedName, setSubmittedName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent page reload
        setSubmittedName(name);
        setName(""); // Clear input after submission
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
                Name Form
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                />
                <button
                    type="submit"
                    className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                    Submit
                </button>
            </form>
            {submittedName && (
                <p className="mt-6 text-center text-lg text-gray-700">
                    You submitted: <span className="font-semibold">{submittedName}</span>
                </p>
            )}
        </div>
    );
};

export default NameForm;
