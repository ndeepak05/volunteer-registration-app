import React, { useState } from 'react'; // Removed useEffect as it's not used in App component

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  // State to hold all applicant data in memory
  const [applicants, setApplicants] = useState([]);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  // Common styles for buttons
  const buttonStyle = "px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105";
  // primaryButton is not used in App component, so it's removed to clear warning.
  // const primaryButton = `bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold ${buttonStyle}`;
  const secondaryButton = `bg-white text-blue-700 border border-blue-300 hover:bg-blue-50 ${buttonStyle}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center p-4 font-sans text-gray-800">
      

      {/* Tailwind CSS Configuration */}
      <style>{`
        body { font-family: 'Inter', sans-serif; }
        .rounded-full { border-radius: 9999px; } /* More rounded for buttons */
        .rounded-lg { border-radius: 0.75rem; } /* Slightly more rounded for cards/containers */
        .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
        .hover\\:shadow-xl:hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); }
        .transition-all { transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 300ms; }
        .duration-300 { transition-duration: 300ms; }
        .transform { transform: var(--tw-transform); }
        .hover\\:scale-105:hover { --tw-scale-x: 1.05; --tw-scale-y: 1.05; }
        .focus\\:ring-blue-500:focus { --tw-ring-color: #3b82f6; }
        .focus\\:border-blue-500:focus { border-color: #3b82f6; }
      `}</style>

      <header className="w-full max-w-5xl bg-white p-6 rounded-lg shadow-xl mb-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <h1 className="text-4xl font-extrabold text-blue-700">Volunteer Connect</h1>
        <nav className="space-x-2 md:space-x-4 flex flex-wrap justify-center">
          <button onClick={() => navigateTo('home')} className={secondaryButton}>Home</button>
          <button onClick={() => navigateTo('register')} className={secondaryButton}>Register</button>
          <button onClick={() => navigateTo('admin')} className={secondaryButton}>Admin View</button>
        </nav>
      </header>

      <main className="w-full max-w-5xl bg-white p-8 rounded-lg shadow-xl min-h-[60vh]">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'register' && <RegistrationForm setApplicants={setApplicants} />}
        {currentPage === 'admin' && <AdminView applicants={applicants} />}
      </main>

      <footer className="mt-12 text-gray-600 text-sm opacity-80">
        <p>&copy; 2025 Volunteer Connect. All rights reserved.</p>
      </footer>
    </div>
  );
};

const HomePage = () => (
  <div className="text-center py-12 px-4">
    <h2 className="text-5xl font-extrabold text-gray-900 mb-6 animate-fade-in-down">Welcome to Volunteer Connect! 👋</h2>
    <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto animate-fade-in-up">
      Your platform for connecting passionate individuals with meaningful opportunities.
    </p>
    <p className="text-lg text-gray-600 max-w-xl mx-auto animate-fade-in-up delay-100">
      Whether you're looking to contribute your skills or seeking dedicated volunteers, you've come to the right place.
      Navigate using the links above to register or view applicants.
    </p>
    <style>{`
      @keyframes fade-in-down {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
      .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
      .delay-100 { animation-delay: 0.1s; }
    `}</style>
  </div>
);

const RegistrationForm = ({ setApplicants }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [schoolCollege, setSchoolCollege] = useState('');
  const [projects, setProjects] = useState('');
  const [projectLink, setProjectLink] = useState('');
  const [workExperience, setWorkExperience] = useState('');
  const [achievements, setAchievements] = useState('');
  const [status, setStatus] = useState(''); // For success/error messages

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Submitting...');

    // Create a new applicant object
    const newApplicant = {
      id: Date.now(), // Simple unique ID for in-memory storage
      name,
      email,
      message,
      schoolCollege,
      projects,
      projectLink,
      workExperience,
      achievements,
      timestamp: new Date().toISOString(), // Store as ISO string for consistent sorting
    };

    // Update the parent's applicants state
    setApplicants(prevApplicants => [newApplicant, ...prevApplicants]); // Add new applicant to the beginning

    setStatus('Registration successful! 🎉');
    setName('');
    setEmail('');
    setMessage('');
    setSchoolCollege('');
    setProjects('');
    setProjectLink('');
    setWorkExperience('');
    setAchievements('');
  };

  const inputStyle = "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200";
  const labelStyle = "block text-gray-700 text-sm font-medium mb-2";
  const submitButtonStyle = "w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-lg shadow-md hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105";

  return (
    <div className="max-w-xl mx-auto p-8 bg-white rounded-xl shadow-2xl border border-blue-100">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">Intern/Volunteer Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className={labelStyle}>Full Name</label>
          <input
            type="text"
            id="name"
            className={inputStyle}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className={labelStyle}>Email</label>
          <input
            type="email"
            id="email"
            className={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="schoolCollege" className={labelStyle}>School/College</label>
          <input
            type="text"
            id="schoolCollege"
            className={inputStyle}
            value={schoolCollege}
            onChange={(e) => setSchoolCollege(e.target.value)}
            placeholder="e.g., University of California, Berkeley"
            required
          />
        </div>
        <div>
          <label htmlFor="projects" className={labelStyle}>Relevant Projects (briefly describe)</label>
          <textarea
            id="projects"
            className={`${inputStyle} h-28 resize-y`}
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
            placeholder="e.g., Developed a task management app using React and Node.js."
          ></textarea>
        </div>
        <div>
          <label htmlFor="projectLink" className={labelStyle}>Project Link (Optional)</label>
          <input
            type="url"
            id="projectLink"
            className={inputStyle}
            value={projectLink}
            onChange={(e) => setProjectLink(e.target.value)}
            placeholder="e.g., https://github.com/your-project-link"
          />
        </div>
        <div>
          <label htmlFor="workExperience" className={labelStyle}>Work Experience (briefly describe)</label>
          <textarea
            id="workExperience"
            className={`${inputStyle} h-28 resize-y`}
            value={workExperience}
            onChange={(e) => setWorkExperience(e.target.value)}
            placeholder="e.g., Software Engineer Intern at Google (Summer 2023)."
          ></textarea>
        </div>
        <div>
          <label htmlFor="achievements" className={labelStyle}>Key Achievements (e.g., awards, certifications)</label>
          <textarea
            id="achievements"
            className={`${inputStyle} h-28 resize-y`}
            value={achievements}
            onChange={(e) => setAchievements(e.target.value)}
            placeholder="e.g., Dean's List (2022, 2023), Certified in AWS Cloud Practitioner."
          ></textarea>
        </div>
        <div>
          <label htmlFor="message" className={labelStyle}>Why do you want to volunteer?</label>
          <textarea
            id="message"
            className={`${inputStyle} h-36 resize-y`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className={submitButtonStyle}>
          Register
        </button>
      </form>
      {status && (
        <p className={`mt-6 text-center font-semibold ${status.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
          {status}
        </p>
      )}
    </div>
  );
};

const AdminView = ({ applicants }) => {
  // Sort applicants by timestamp in descending order (most recent first)
  const sortedApplicants = [...applicants].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return (
    <div className="p-6">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">Applicant List</h2>
      {sortedApplicants.length === 0 ? (
        <p className="text-center text-gray-600 text-lg py-10">No applicants registered yet. Start by filling out the registration form!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedApplicants.map((applicant) => (
            <div key={applicant.id} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <h3 className="text-2xl font-semibold text-gray-900 mb-3 flex items-center">
                <i className="fas fa-user-circle text-blue-500 mr-3 text-2xl"></i> {applicant.name}
              </h3>
              <p className="text-gray-700 mb-2 flex items-center"><i className="fas fa-envelope text-gray-500 mr-2"></i> <strong>Email:</strong> {applicant.email}</p>
              <p className="text-gray-700 mb-2 flex items-center"><i className="fas fa-graduation-cap text-gray-500 mr-2"></i> <strong>School/College:</strong> {applicant.schoolCollege || 'N/A'}</p>
              <p className="text-gray-700 mb-2 flex items-center"><i className="fas fa-folder-open text-gray-500 mr-2"></i> <strong>Projects:</strong> {applicant.projects || 'N/A'}</p>
              {applicant.projectLink && (
                <p className="text-gray-700 mb-2 flex items-center">
                  <i className="fas fa-link text-blue-500 mr-2"></i>
                  <strong>Project Link:</strong>{" "}
                  <a
                    href={applicant.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline ml-1 truncate"
                    title={applicant.projectLink}
                  >
                    {applicant.projectLink.length > 30 ? applicant.projectLink.substring(0, 27) + '...' : applicant.projectLink}
                  </a>
                </p>
              )}
              <p className="text-gray-700 mb-2 flex items-center"><i className="fas fa-briefcase text-gray-500 mr-2"></i> <strong>Work Experience:</strong> {applicant.workExperience || 'N/A'}</p>
              <p className="text-gray-700 mb-4 flex items-center"><i className="fas fa-trophy text-gray-500 mr-2"></i> <strong>Achievements:</strong> {applicant.achievements || 'N/A'}</p>
              <p className="text-gray-700 mb-4 border-t pt-4 border-gray-200"><strong>Why volunteer:</strong> {applicant.message}</p>
              <p className="text-gray-500 text-sm mt-auto">
                Registered on: {new Date(applicant.timestamp).toLocaleString() || 'N/A'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
