
import React from 'react';

const SpecializedStacks: React.FC = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">Specialized Stacks: New Architectures</h2>
      <p className="text-lg text-stone-600 mb-8 max-w-3xl">Not everyone is trying to build a better SQL. This section explores technologies that are taking novel approaches to data. They're built for specific, modern problems: real-time state, lightning-fast search, or just abstracting the database away entirely. These are the specialists you call when a general-purpose tool won't cut it.</p>
      
      <div className="prose prose-stone lg:prose-lg max-w-none space-y-8">
        <div>
          <h3>The Original BaaS: Firebase</h3>
          <p>We have to mention the OG. Firebase (acquired by Google) pioneered the "Backend-as-a-Service" (BaaS) category. Its Firestore database isn't SQL. It's a NoSQL document database that is *real-time by default*. You "subscribe" to a query, and as the data changes, your app's UI updates automatically. It's an "IKEA flat-pack" for building apps: you get auth, storage, hosting, and a real-time DB in one box. It's incredibly fast to build with, but you are *deep* inside the Google/Firebase ecosystem.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Blazing-fast development, real-time by default, fully managed, excellent auth and ecosystem.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> Vendor lock-in, NoSQL structure can be difficult for relational problems, complex pricing at scale.</li>
          </ul>
        </div>
        
        <div>
          <h3>The State Machine: Convex</h3>
          <p>Convex looks at modern apps and says, "You don't need a database, you need *global state*." It's a fascinatingly new idea. Convex *is* your backend. You write your backend functions (queries and "mutations") in TypeScript, and Convex runs them. It provides a transactional, real-time database that is *reactive by default*. You don't "poll" the database; your React components just re-render when the data they depend on changes. It's like Firebase, but with a full, server-side function environment and strong consistency. It aims to eliminate the entire concept of a "REST API" or "GraphQL API" between your client and server.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Eliminates "backend" boilerplate, real-time and reactive by default, transactional, great TypeScript integration.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> A very new paradigm (requires buy-in), vendor lock-in, still a growing ecosystem.</li>
          </ul>
        </div>

        <div>
          <h3>The Search Specialist: Manticore Search</h3>
          <p>Manticore is for when your search bar feels more like a "suggestion" bar. It's not a general-purpose database; it's a database *for search*. It's a modern, open-source fork of an older project (Sphinx) and is built to be a faster, lighter alternative to the giant <span className="font-semibold">Elasticsearch</span>. You'd use Manticore *alongside* your main database (like Postgres) to provide lightning-fast, complex, full-text search for your app. It's built in C++ and is famously quick and resource-efficient.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Extremely fast full-text search, low resource usage, SQL-like query language (SQL-like), handles large datasets.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> It's a specialized tool (not a primary DB), smaller community than Elasticsearch, requires data synchronization.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SpecializedStacks;
