import Header from '../components/Header';
import Projects from '../components/Projects';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <Header />
      <a
        href="#projects"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        View My Work
      </a>
      <Projects />
    </div>
  );
}