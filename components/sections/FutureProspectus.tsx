
import React from 'react';

const FutureProspectus: React.FC = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">Future Prospectus (2025-2030)</h2>
      <p className="text-lg text-stone-600 mb-8 max-w-3xl">Predicting the future of this space is a fool's errand, but several trends are so powerful they're unavoidable. If the last five years were about fragmenting into specialized tools, the next five will be about bundling them back together in smarter ways and blurring the lines between them.</p>

      <div className="prose prose-stone lg:prose-lg max-w-none space-y-6">
        <div>
          <h3 className="text-cyan-800">1. The AI Vector Tsunami</h3>
          <p>This is already here, but it's accelerating. AI (LLMs) requires "vector embeddings" to find "semantically similar" data. This has sparked a gold rush for "Vector Databases" (e.g., Pinecone, Weaviate). The big trend? This isn't remaining a separate category. Postgres (with `pg_vector`), SQLite (with extensions), and even search indexes (Manticore, Elastic) are all adding first-class vector search. Your primary database will also be your AI database. This is non-negotiable.</p>
        </div>
        <div>
          <h3 className="text-cyan-800">2. The Edge Becomes the Default</h3>
          <p>The "Edge" (Turso, D1) won't be a niche. As serverless compute (Workers, Vercel Edge Functions) becomes the default way to build, "Edge Data" will follow. The challenge will be solving the "write" problem. Expect to see new, clever consistency models that go beyond "single-primary-region" and allow for "multi-leader" writes, making data truly global and fast, for everyone. This will kill the "loading spinner" for good.</p>
        </div>
        <div>
          <h3 className="text-cyan-800">3. The Great Unbundling (and Re-bundling)</h3>
          <p>We're seeing two trends at once. <span className="font-semibold">Unbundling:</span> Neon unbundles Postgres's storage and compute. <span className="font-semibold">Re-bundling:</span> Supabase and Convex re-bundle the database with auth, storage, and functions. The winners will be the platforms that offer the best *developer experience*. Abstracting away the "database" entirely (like Convex) is a powerful idea that will gain traction, even if the "all-in-one" platform is just a smart wrapper around unbundled, best-in-class services (like Neon for DB, Clerk for Auth, etc.).</p>
        </div>
        <div>
          <h3 className="text-cyan-800">4. The "Multi-Modal" Database</h3>
          <p>The lines are blurring. Postgres is already a relational, document (JSON), and vector database. Manticore is a search index that speaks SQL. The future database will be "multi-modal" by default. You won't have a separate database for your relational data, your graph data, your time-series data, and your vector data. You'll have one platform that can handle all of it, and you'll use the right query language or API for the right job. The database will become a true "data platform" that just... works.</p>
        </div>
      </div>
    </section>
  );
};

export default FutureProspectus;
