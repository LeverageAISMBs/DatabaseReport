
import React from 'react';

const EdgeAndBeyond: React.FC = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">The Edge & Beyond: Data at the Perimeter</h2>
      <p className="text-lg text-stone-600 mb-8 max-w-3xl">This section covers the revolution happening at the other end of the spectrum: the "small data" world. The little engine that could, SQLite, has been given a passport and a Red Bull. "Edge" databases are about moving data from a few central data centers to hundreds of locations worldwide, as close to your users as possible, for light-speed applications.</p>
      
      <div className="prose prose-stone lg:prose-lg max-w-none space-y-8">
        <div>
          <h3>The Globetrotter: Turso (libSQL)</h3>
          <p>Turso is built on a fork of SQLite called <span className="font-semibold">libSQL</span>. Their idea is simple: SQLite is amazing, but it's local-only. What if you could have a "main" SQLite database and then replicate it, read-only, to dozens of cities around the world? Your users in Tokyo, London, and Chicago all query their *local* copy. It's "read-globally, write-centrally." For apps that are 99% reads (like blogs, e-commerce catalogs, marketing sites), this means absurdly low latency.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Unbelievably fast global reads, uses familiar SQLite, generous free tier, "scales to zero" by default.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> Write-latency is still tied to your primary region. It's not for highly-transactional, write-heavy apps (like a chat app).</li>
          </ul>
        </div>

        <div>
          <h3>The Worker's Friend: Cloudflare D1</h3>
          <p>Cloudflare, the king of the edge, built D1. It's also built on SQLite, but with a different goal. It's designed to be the perfect companion to Cloudflare Workers (their serverless functions). It's a "serverless database on the edge." While still in its early days, the promise is a simple, transactional, SQL database that lives everywhere your serverless functions do. It uses a "eventual consistency" model for replication, making it a bit more flexible for writes than Turso's model, but also a bit more complex to reason about.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Deeply integrated with the Cloudflare ecosystem, simple SQL interface, designed for serverless.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> Still a relatively new product, consistency model can be tricky, tied to the Cloudflare platform.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default EdgeAndBeyond;
