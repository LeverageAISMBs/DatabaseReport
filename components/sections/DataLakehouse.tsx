
import React from 'react';

const DataLakehouse: React.FC = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-4 text-cyan-700">The Data Lakehouse: Analytics at Scale</h2>
      <p className="text-lg text-stone-600 mb-8 max-w-3xl">This section is about the *other* side of the database world: not apps, but *analytics*. This is the "big data" problem. For years, you had a "Data Warehouse" (structured, expensive) or a "Data Lake" (a swamp of files). The "Lakehouse" is the attempt to get the best of both, and it's built on two key ideas: cheap object storage and a smart "table format" to make sense of it all.</p>
      
      <div className="prose prose-stone lg:prose-lg max-w-none space-y-8">
        <div>
          <h3>The Infinite Garages: S3 & R2</h3>
          <p>The foundation of the modern data world is "bucket" or "object" storage. Amazon S3 is the original. Cloudflare R2 is the hot new challenger (promising zero egress fees). Think of them as infinite digital garages. You can dump *anything* in there—terabytes, petabytes—for pennies. The problem? It's just a pile of boxes. You have no idea what's inside them or how they relate. It's a "data lake," and it's easy to drown in.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Infinitely scalable, incredibly cheap, durable, the de-facto standard for unstructured data.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> It's NOT a database. It's just storage. No transactions, no indexing, slow to query ("data swamp").</li>
          </ul>
        </div>
        
        <div>
          <h3>The Robotic Librarian: Apache Iceberg</h3>
          <p>This is the magic piece. Apache Iceberg (and its rivals, Delta Lake and Hudi) is the "robotic-librarian-with-a-clipboard" for your S3 garage. It's an open-source <span className="font-semibold">table format</span>. It's a set of "manifest" files that sit *on top* of your raw data files (like Parquet files) in S3 and tell you what's where. Suddenly, your data swamp has "tables." You can run SQL queries on them. You can have transactions (ACID). You can go back in time ("time travel"). You can update a single row without rewriting a 10-terabyte file. It's what turns a "Data Lake" into a "Data Lakehouse." Platforms like <span className="font-semibold">Snowflake</span> and <span className="font-semibold">Databricks</span> have built trillion-dollar businesses on this concept.</p>
          <ul>
            <li><span className="font-semibold text-green-700">✔ Strengths:</span> Brings SQL and ACID transactions to data lakes, open format (no vendor lock-in), time travel, query performance.</li>
            <li><span className="font-semibold text-red-700">✘ Weaknesses:</span> It's a complex ecosystem, not for transactional (app) workloads, requires a query engine (like Spark, Trino, or DuckDB).</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DataLakehouse;
