import { FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-10 mt-16">
      <div className="max-w-xl mx-auto text-center space-y-4">
        <h4 className="text-xl font-semibold">Get in Touch</h4>
        <p className="text-gray-700">Feel free to reach out!</p>
        <a
          href="mailto:joshualhatchard@gmail.com"
          className="text-blue-600 hover:underline block"
        >
          joshualhatchard@gmail.com
        </a>
        <div className="flex justify-center space-x-6 mt-4 text-gray-700 text-2xl">
          <a
            href="https://www.linkedin.com/in/joshhatchard"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-700"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/joshhatchard"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-gray-900"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </footer>
  );
}