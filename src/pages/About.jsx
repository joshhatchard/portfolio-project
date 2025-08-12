export default function About() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md space-y-16">

      {/* Profile Section */}
      <section className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="relative w-full md:w-1/3 aspect-[5/6]">
          <div className="absolute top-1 left-1 md:top-3 md:left-3 w-full h-full bg-purple-600 z-0"></div>
          <img
            src="/images/profile.webp"
            alt="Profile"
            className="relative w-full h-full object-cover z-10"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <div className="text-gray-700 leading-relaxed space-y-4">
            <p>
              My journey into design began with a love for digital media, which soon evolved 
              into a passion for crafting thoughtful, user-focused experiences. I’m currently 
              studying a Bachelor of Interaction Design and Computer Science at the University 
              of Sydney, where I am able to combine both my technical curiosity and creative drive.
            </p>
            <p>
              Growing up in Sydney, I’ve always been drawn to the water, and the beach remains one 
              of my favourite places to relax. When I’m not designing you’ll likely find me out on 
              a drive, adventuring new places, taking a much needed nap, or diving into some niche 
              skill to add to my collection. I also enjoy illustrating and keeping up with new tech.
            </p>
          </div>
        </div>
      </section>

      {/* Illustration Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Illustration</h3>
        <p className="text-gray-700 mb-6 text-center md:text-left">
          Here are some of my illustration placeholders — stay tuned for actual artwork!
        </p>

        <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-300 w-full min-h-[10rem] flex-1"></div>
          ))}
        </div>
      </section>

      {/* Beach Photos Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Beach Photos</h3>
        <p className="text-gray-700 mb-6 text-center md:text-left">
          Some snapshots of my favourite beach spots.
        </p>

        <div className="flex flex-wrap gap-6 justify-center">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className="bg-gray-300 w-full sm:w-[48%] md:w-[30%] min-h-[10rem]"
            ></div>
          ))}
        </div>
      </section>

      {/* Favorite Apps Section */}
      <section>
        <h3 className="text-2xl font-semibold mb-4 text-center md:text-left">Favorite Apps</h3>
        <p className="text-gray-700 mb-6 text-center md:text-left">
          Some of my favorite apps I use daily.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 max-w-xl mx-auto md:mx-0">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className="bg-gray-300 h-16 rounded-sm"
            ></div>
          ))}
        </div>
      </section>

    </main>
  );
}
