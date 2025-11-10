
import React from 'react';

const Home: React.FC = () => {
  return (
    <section className="prose prose-stone lg:prose-lg max-w-none">
      <h1 className="text-cyan-700">The Shifting Sediments</h1>
      <p className="text-2xl text-stone-600">A Report on the Wild, Unpredictable, and Weirdly Exciting World of Modern Database Technology (as of November 2025).</p>
      
      <p>Let's be honest. Databases are plumbing. They're the miles of unseen pipes, the humming boiler in the basement, the complex tangle of infrastructure that nobody thinks about until the water runs cold or, God forbid, brown. It's the least sexy part of technology. It's supposed to just *work*.</p>
      
      <p>And yet, the people building this plumbing are in the middle of a ferocious, multi-billion dollar street fight. The last decade, and particularly the last few years, has seen a quiet revolution. The old gods of data—the beige IBM mainframes, the monolithic Oracle installations—are still around, but they're no longer the only game in town. The world of data storage has fragmented into a dizzying array of specialized tools, serverless wonders, and edge-native upstarts.</p>
      
      <p>We've gone from a world where your choice was "which giant, eye-wateringly expensive relational database do I want?" to a world where you ask: "Do I even *need* a server? Should my database live in 300 cities at once? Is my database also my search engine? Is it... also my application logic?"</p>
      
      <p>This report is your guide to that new, confusing landscape. We'll start with a quick hop through history, then dive headfirst into the key players, the disruptive ideas, and the market forces shaping the very foundation of the digital world. Buckle up. The plumbing is getting interesting.</p>

      <h3 className="text-cyan-700">A (Very) Brief History of Keeping Stuff</h3>
      <p>In the beginning, there was the Mainframe. A beige god in an air-conditioned temple, tended to by priests in lab coats. IBM's System R was the genesis. Then, in 1970, a man named Edgar F. Codd, an IBMer himself, published a paper. "A Relational Model of Data for Large Shared Data Banks." It was the shot heard 'round the world. It was the idea that data could be organized into simple tables (relations) and manipulated with a formal language. That language became SQL (Structured Query Language).</p>
      
      <p>This sparked the first gold rush. Giants like Oracle and, later, Microsoft (with SQL Server) rose to power. But in the true spirit of innovation, a bunch of academics at Berkeley decided they could do better. Their project, which started in the 80s, was called Postgres. It was open-source, powerful, and, for a long time, mostly the domain of computer science departments. Around the same time, a couple of Swedes built MySQL, which was fast, simple, and perfect for the coming dot-com boom. It became the 'M' in the all-powerful LAMP (Linux, Apache, MySQL, PHP) stack.</p>
      
      <p>And then there was SQLite. A database not as a giant server, but as a *file*. A one-man project that now runs on... well, pretty much everything. Your phone, your web browser, that smart toaster you regret buying. That's the bedrock. For decades, that was the world: a few big kings (Oracle, SQL Server), a few open-source champions (Postgres, MySQL), and the plucky lightweight (SQLite). Things were stable. And then, the cloud... and the smartphone... and serverless... and AI... and everything changed at once.</p>
    </section>
  );
};

export default Home;
