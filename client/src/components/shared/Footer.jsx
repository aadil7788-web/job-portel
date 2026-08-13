import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 mt-auto">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Job<span className="text-blue-500">Portal</span>
            </h2>

            <p className="text-gray-400 text-sm mt-3 max-w-sm leading-relaxed">
              Find your dream job and connect with the best career
              opportunities from top companies.
            </p>
          </div>


          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-sm">
              <Link
                to="/"
                className="hover:text-blue-400 transition"
              >
                Home
              </Link>

              <Link
                to="/jobs"
                className="hover:text-blue-400 transition"
              >
                Find Jobs
              </Link>

              <Link
                to="/browse"
                className="hover:text-blue-400 transition"
              >
                Browse Jobs
              </Link>
            </div>
          </div>


          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect With Us
            </h3>

            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <p>📧 asad@jobportal.com</p>
              <p>📍 India</p>
            </div>

            <div className="flex gap-3 mt-4">

              <Link
                to="https://github.com/asadcodes078/job-portal"
                className="px-3 py-2 rounded-lg bg-gray-800 hover:bg-blue-600 hover:text-white transition"
              >
                GitHub
              </Link>

              <Link
                to="https://www.linkedin.com/in/asad-azam-4b70532b4"
                className="px-3 py-2 rounded-lg bg-gray-800 hover:bg-blue-600 hover:text-white transition"
              >
                LinkedIn
              </Link>

            </div>
          </div>

        </div>
      </div>


      {/* Bottom */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} JobPortal. All Rights Reserved.
          </p>

          <div className="flex gap-5 text-sm text-gray-500">
            <Link
              to="/privacy"
              className="hover:text-blue-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-blue-400 transition"
            >
              Terms
            </Link>
          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;