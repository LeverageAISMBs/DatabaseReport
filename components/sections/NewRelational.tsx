
import React from 'react';

const NewRelational: React.FC = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">The New Relational: Postgres is King</h2>
      <p className="text-lg text-stone-600 mb-8 max-w-3xl">This section explores the evolution of the most dominant force in modern open-source databases: Postgres. It's no longer just a database; it's an ecosystem. An entire generation of startups is being built not *on* Postgres, but *around* it, adding serverless capabilities, backend-as-a-service wrappers, and solving its hardest scaling problems.</p>
      
      <div className="prose prose-stone lg:prose-lg max-w-none space-y-8">
        <div>
          <h3>The Immortal: PostgreSQL</h3>
          <p>Postgres is the "immortal" cockroach of databases, in the best possible way. It's over 30 years old and yet, somehow, it's the hottest thing in tech. Why? It's open-source, rock-solid, and extensible. It's become a "data platform." Need JSON? Postgres has it. Geospatial? Got it. Full-text search? Check. Vector search for AI? Yup. It's the Swiss Army knife that's also a battle-tested broadsword.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Unmatched reliability, extensibility, massive community, SQL and NoSQL features (JSONB), powerful indexing.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> Can be complex to manage, tune, and scale (especially connections). "Default" Postgres isn't serverless.</li>
          </ul>
        </div>

        <div>
          <h3>The Easy Button: Supabase</h3>
          <p>Supabase looked at Firebase, then looked at Postgres, and asked, "Why not both?" They didn't build a new database. They put a beautiful, batteries-included trench coat on top of Postgres. It gives you a Postgres database, plus auth, real-time subscriptions, object storage, and auto-generated APIs, all in one package. It's the "Backend-as-a-Service" for the Postgres generation.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Incredible speed-to-market, open-source (you can self-host), leverages core Postgres, all-in-one backend.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> You're tied to their ecosystem/APIs (though you can always eject to raw Postgres), real-time can get expensive at scale.</li>
          </ul>
        </div>

        <div>
          <h3>The Evaporator: Neon</h3>
          <p>Neon asked a different question: "What if Postgres could... evaporate?" They tackled the hardest part of Postgres: its stateful, disk-bound nature. Neon separates storage and compute. Your "database" is just data sitting in an S3-like object store. When you query it, a compute instance spins up in milliseconds, runs the query, and spins back down. It's true serverless Postgres. It's a technical marvel, enabling branching (like Git, for your database), point-in-time recovery, and bottomless storage.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> True serverless (pay-per-use), scales to zero, instant database branching, bottomless storage.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> Potential for "cold starts" (though they're *very* fast), a newer technology, different pricing model can be hard to predict.</li>
          </ul>
        </div>

        <div>
          <h3>The Scaling Problem: Notion & Sharding</h3>
          <p>The user "Notion" isn't a database, but their story is crucial. They famously ran their entire, massive operation on a single, monolithic Postgres database. Until they couldn't. Their engineers, faced with a billion user-created pages, had to perform open-heart surgery on a running marathoner. They manually sharded (split) their database into smaller, manageable pieces. This problem—how to "shard" Postgres without interrupting service—has given rise to powerful extensions like <span className="font-semibold">Citus</span> (now part of Microsoft) and platforms like <span className="font-semibold">PlanetScale</span> (which brings sharding to MySQL via Vitess). It's the final frontier for Postgres: true, "Big Tech" horizontal scaling.</p>
        </div>
      </div>
    </section>
  );
};

export default NewRelational;
