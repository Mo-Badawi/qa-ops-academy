/* m08. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m08", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Databases", eyebrow:"Sector: Database Foundations",
    badge:"Database Recruit",
    story:"The Handler opens the SQL module. <b>\u201cEvery bit of data you've tested through this API actually lives somewhere, recruit. Time to go underneath.\u201d</b>",
    objectives:["Define what a database is","Understand why applications need one","Recognize the database as the source of truth"],
    explainHTML:`
      <p>A <strong>database</strong> is an organized system for storing, retrieving, and managing data reliably — far beyond what a simple file could handle safely for many users at once. Every product, order, and user account you tested through NimbusCart's API in the API module is actually stored in a real database underneath it.</p>`,
    tip:"When in doubt about whether the API is lying or the UI is lying, the database is your tiebreaker — it's the actual source of truth.",
    mistake:"Trusting only what the UI or API shows without ever checking the underlying data — surface layers can have bugs that hide what's really stored.",
    example:"NimbusCart's real backend (built in the API module) stores every product, cart item, and order in a real SQLite database, not in memory.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Database", def:"An organized system for storing, retrieving, and managing data reliably"},
        {term:"Source of Truth", def:"The place where the real, authoritative data actually lives"},
        {term:"Query", def:"A request asking the database for specific data"},
        {term:"Table", def:"A structured collection of related data, organized into rows and columns"}
      ]},
    quiz:[
      {q:"A database is best described as...", opts:["A single file with no structure","An organized system for storing and finding data","A set of files that only one program at a time can open and change","A user interface"], correct:1, exp:"Databases provide organized, reliable data storage and retrieval."},
      {q:"Why is the database considered the 'source of truth'?", opts:["It's always visible to users","The UI and the API only show what is stored there","It always holds a newer version of the data than the API returns","It never contains bugs"], correct:1, exp:"UI and API layers can have bugs; the database holds the actual stored data."},
      {q:"Why might a tester check the database directly instead of trusting only the UI?", opts:["It's never necessary","The UI or API could have bugs that hide what's actually stored", "Databases are always wrong","It replaces the need for any other testing"], correct:1, exp:"Direct database checks catch bugs that surface layers might hide."}
    ]
  },
  {
    id:"c2", num:2, title:"Relational Databases &amp; Tables", eyebrow:"Sector: Database Foundations",
    badge:"Structure Analyst",
    story:"The Handler: <b>\u201cNimbusCart's data isn't one giant blob. It's organized into related tables. Learn the shape.\u201d</b>",
    objectives:["Understand what a relational database is","Understand tables as rows and columns","Recognize how NimbusCart's data is organized into separate tables"],
    explainHTML:`
      <p>A <strong>relational database</strong> organizes data into <strong>tables</strong> — each table holding one kind of thing (like <code>products</code> or <code>orders</code>), structured into rows (individual records) and columns (attributes of each record). Tables can then be related to each other, which is where the 'relational' part comes in.</p>`,
    tip:"A well-designed table holds exactly one kind of thing — mixing unrelated data into one table is usually a sign of a design problem.",
    mistake:"Assuming all of an application's data lives in one giant table — real applications split data into many focused, related tables.",
    example:"NimbusCart's database has separate tables for users, products, orders, and order_items — each focused on one kind of data.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Table", def:"A structured collection of one kind of data"},
        {term:"Row", def:"A single record within a table"},
        {term:"Column", def:"A single attribute shared across every row in a table"},
        {term:"Relational", def:"Describes a database where separate tables can be connected to each other"}
      ]},
    quiz:[
      {q:"A relational database organizes data into...", opts:["One giant table","Separate, related tables","Plain text files only","A single spreadsheet"], correct:1, exp:"Relational databases split data into focused, related tables."},
      {q:"A row in a table represents...", opts:["A single attribute","A single record","An entire table","A database connection"], correct:1, exp:"Each row is one individual record."},
      {q:"Why does NimbusCart use separate tables for users, products, and orders?", opts:["SQL allows only a limited number of columns in each table","Each table describes one kind of thing","There's no reason, it's arbitrary","To make queries slower"], correct:1, exp:"Focused, separate tables are the core relational design principle."}
    ]
  },
  {
    id:"c3", num:3, title:"Primary Keys", eyebrow:"Sector: Database Foundations",
    badge:"Key Specialist",
    story:"The Handler: <b>\u201cEvery row needs a way to be uniquely identified. That's the primary key's whole job.\u201d</b>",
    objectives:["Define a primary key","Understand why every table needs one","Recognize primary keys in NimbusCart's schema"],
    explainHTML:`
      <p>A <strong>primary key</strong> is a column (or set of columns) that uniquely identifies each row in a table — no two rows can share the same primary key value, and it can never be empty. NimbusCart's <code>products.id</code>, <code>users.id</code>, and <code>orders.id</code> are all primary keys.</p>`,
    tip:"When writing a query that should return exactly one row, filter by the primary key — it's the only column truly guaranteed to be unique.",
    mistake:"Assuming a column like 'email' or 'title' is safely unique without actually checking — only a真 declared primary key (or unique constraint) is guaranteed unique.",
    example:"NimbusCart's products.id is the primary key — product #4 is always exactly one specific row, guaranteed.",
    activity:{ type:"decision", instructions:"Decide which column is the correct primary key candidate.",
      scenario:"You're reviewing NimbusCart's orders table, which has columns: id, user_id, status, total, created_at. Which column is the primary key?",
      options:[
        {label:"status — it describes the order's current state", correct:false, feedback:"Incorrect — many orders can share the same status; it isn't unique."},
        {label:"id — a unique, auto-incrementing identifier for each order", correct:true, feedback:"Correct — id uniquely identifies each individual order row."},
        {label:"created_at — the timestamp when the order was placed", correct:false, feedback:"Incorrect — two orders could theoretically share the same timestamp; it isn't a reliable unique identifier."}
      ]},
    quiz:[
      {q:"A primary key must be...", opts:["Repeated across many rows","Unique across every row, and never empty","Always a text column","Optional"], correct:1, exp:"Primary keys uniquely and reliably identify each row."},
      {q:"Why filter by primary key when you need exactly one row?", opts:["It's slower than other columns","It's the only column truly guaranteed to be unique","Primary keys are optional","It always returns multiple rows"], correct:1, exp:"Primary key uniqueness is guaranteed by the database itself."},
      {q:"Why not assume a column like 'email' is safely unique without checking?", opts:["Email columns are always unique automatically","Only a declared primary key or unique constraint is actually guaranteed unique","Email addresses can't be duplicated ever","It doesn't matter for testing"], correct:1, exp:"Uniqueness must be enforced explicitly — never assumed."}
    ]
  },
  {
    id:"c4", num:4, title:"Foreign Keys &amp; Relationships", eyebrow:"Sector: Database Foundations",
    badge:"Relationship Mapper",
    story:"The Handler: <b>\u201cTables connect to each other through foreign keys. This is how an order actually knows which user placed it.\u201d</b>",
    objectives:["Define a foreign key","Understand how foreign keys create relationships between tables","Recognize one-to-many relationships in NimbusCart's schema"],
    explainHTML:`
      <p>A <strong>foreign key</strong> is a column in one table that references the primary key of another table, creating a relationship between them. <code>orders.user_id</code> is a foreign key referencing <code>users.id</code> — this is how the database knows exactly which user placed which order.</p>`,
    tip:"When investigating a data problem, foreign keys are your map — trace them to understand exactly how tables connect.",
    mistake:"Assuming two tables are related just because their data seems similar, without confirming an actual foreign key connects them.",
    example:"NimbusCart's order_items.order_id and order_items.product_id are both foreign keys — one links back to the order, the other to the specific product ordered.",
    activity:{ type:"decision", instructions:"Decide which relationship this foreign key describes.",
      scenario:"NimbusCart's order_items table has a column called order_id, which references orders.id. What does this foreign key relationship mean?",
      options:[
        {label:"Each order_items row belongs to exactly one specific order", correct:true, feedback:"Correct — the foreign key ties each order_items row back to the one order it belongs to."},
        {label:"Each order can only ever have one order_items row", correct:false, feedback:"Incorrect — a foreign key allows MANY order_items rows to reference the same order (one order, many items)."},
        {label:"order_id has no real meaning — it's just a coincidence in naming", correct:false, feedback:"Incorrect — a foreign key is a real, enforced relationship, not a naming coincidence."}
      ]},
    quiz:[
      {q:"A foreign key is...", opts:["A random unrelated column","A column that points to another table's primary key","Always the same as a primary key","A second primary key that is used when the first one is empty"], correct:1, exp:"Foreign keys are how relational databases connect tables together."},
      {q:"orders.user_id being a foreign key to users.id means...", opts:["Nothing meaningful","Each order is linked to exactly one specific user","Users can't place orders","Orders and users are unrelated"], correct:1, exp:"This is the classic one-to-many relationship: one user, many orders."},
      {q:"Why trace foreign keys when investigating a data problem?", opts:["They show which user changed a row last, and at what time","They show how the tables really connect","Foreign keys are decorative only","It only matters for developers"], correct:1, exp:"Foreign keys reveal the real structural connections in the data."}
    ]
  },
  {
    id:"c5", num:5, title:"ER Diagrams &amp; the Database Explorer", eyebrow:"Sector: Database Foundations",
    badge:"Schema Cartographer",
    story:"The Handler: <b>\u201cEnough diagrams on paper. Go explore NimbusCart's real, live database schema yourself.\u201d</b>",
    objectives:["Understand an ER (Entity-Relationship) diagram conceptually","Explore a real database's tables, columns, and foreign keys directly","Connect schema structure to real, live sample data"],
    explainHTML:`
      <p>An <strong>ER diagram</strong> visually maps a database's tables and how they relate — normally drawn as boxes (tables) connected by lines (foreign key relationships). Rather than a static diagram, this chapter's Database Explorer lets you inspect NimbusCart's real, live schema directly — every table, column, and foreign key, straight from the running database.</p>`,
    tip:"When joining a new company, exploring the real schema directly is often faster and more reliable than an out-of-date ER diagram someone drew months ago.",
    mistake:"Relying on an old, possibly outdated diagram instead of checking what the live schema actually looks like right now.",
    example:"NimbusCart's real schema has grown to include addresses, inventory, payments, coupons, reviews, notifications, and audit_logs alongside the core tables.",
    activity:{ type:"dbexplorer", instructions:"Explore at least 4 different tables in NimbusCart's real, live database — inspect their columns, foreign keys, and live sample data.",
      minTables:4 },
    quiz:[
      {q:"An ER diagram visually represents...", opts:["Only the API's endpoints","A database's tables and how they relate to each other","The frontend's component structure","Server uptime"], correct:1, exp:"ER diagrams map tables and their relationships."},
      {q:"Why might exploring the live schema directly beat relying on an old diagram?", opts:["Diagrams are always more accurate","A diagram can be out of date","A diagram cannot show how two tables are related","Live exploration is never useful"], correct:1, exp:"Schemas evolve — a live look is more trustworthy than a stale document."},
      {q:"A foreign key shown in the Database Explorer represents...", opts:["A column with no real purpose","An enforced link to another table's primary key","A type of index only","A copy of a column, kept so that searches in the table run faster"], correct:1, exp:"The Explorer surfaces real foreign key relationships from the live schema."}
    ]
  },
  {
    id:"c6", num:6, title:"Introduction to SQL &amp; SELECT", eyebrow:"Sector: SQL Lab",
    badge:"Query Writer",
    story:"The Handler: <b>\u201cTime to actually talk to the database. SELECT is where every SQL query starts.\u201d</b>",
    objectives:["Understand SQL as the language for querying databases","Write a basic SELECT statement","Retrieve every column and row from a real table"],
    explainHTML:`
      <p><strong>SQL</strong> (Structured Query Language) is how you ask a relational database for data. <code>SELECT * FROM products;</code> retrieves every column (<code>*</code>) for every row in the <code>products</code> table. This chapter's SQL Lab runs your queries against a real, isolated copy of NimbusCart's database — genuine SQL, genuine results.</p>`,
    tip:"Using SELECT * is fine for quick exploration, but in real test scripts, naming exact columns makes your intent clearer and your queries more resilient to schema changes.",
    mistake:"Forgetting the FROM clause, or misspelling a table name — both produce a clear SQL error rather than silently returning nothing.",
    example:"SELECT * FROM products; against NimbusCart's real database returns all 8 seeded products, exactly as stored.",
    activity:{ type:"sqllab", instructions:"Write a query that retrieves every column, for every row, in the products table.",
      task:"Retrieve every column and every row from the products table.",
      starter:"", hint:"SELECT * FROM products;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 8) return {ok:false, msg:"Expected exactly 8 product rows back — check your table name and that you're not filtering anything out."};
        if(!result.columns.includes("title") || !result.columns.includes("price")) return {ok:false, msg:"Make sure you're selecting every column (try SELECT *), not just a few."};
        return {ok:true, msg:"Correct — retrieved all 8 real products from the database."};
      }},
    quiz:[
      {q:"SQL stands for...", opts:["Simple Query Logic","Structured Query Language","System Query Loader","Server Query List"], correct:1, exp:"SQL is Structured Query Language."},
      {q:"SELECT * FROM products; retrieves...", opts:["Only the first row","Every column, for every row, in the products table","Only the id column","Nothing, it's invalid syntax"], correct:1, exp:"* means 'every column'; no WHERE clause means 'every row'."},
      {q:"Why prefer naming exact columns over SELECT * in real test scripts?", opts:["SELECT * is always forbidden","Naming columns makes intent clearer and more resilient to schema changes","It's required for the query to run at all","Named columns are always faster"], correct:1, exp:"Explicit columns are more maintainable and self-documenting."}
    ]
  },
  {
    id:"c7", num:7, title:"Filtering with WHERE", eyebrow:"Sector: SQL Lab",
    badge:"Filter Specialist",
    story:"The Handler: <b>\u201cSELECT * gets you everything. WHERE gets you only what you actually need.\u201d</b>",
    objectives:["Use WHERE to filter rows by a condition","Combine comparison operators with WHERE","Understand WHERE as essential for targeted validation queries"],
    explainHTML:`
      <p>The <strong>WHERE</strong> clause filters which rows a query returns, based on a condition. <code>SELECT * FROM products WHERE price &lt; 50;</code> returns only products priced under $50 — everything else is excluded.</p>`,
    tip:"When validating a specific bug report, a precise WHERE clause targeting the exact row in question is far faster than scrolling through every row manually.",
    mistake:"Using = to compare against NULL values — NULL requires IS NULL, since = NULL never matches anything in SQL.",
    example:"Investigating a pricing bug on one specific product is much faster with WHERE id = 4 than browsing the entire products table.",
    activity:{ type:"sqllab", instructions:"Write a query that retrieves only products priced under $50.",
      task:"Retrieve only the products priced under $50.",
      starter:"", hint:"SELECT * FROM products WHERE price < 50;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 3) return {ok:false, msg:"Expected exactly 3 products under $50 — double check your WHERE condition."};
        if(!result.rows.every(r=> Number(r.price) < 50)) return {ok:false, msg:"Some returned rows aren't actually under $50 — check your comparison operator."};
        return {ok:true, msg:"Correct — found the 3 real products priced under $50."};
      }},
    quiz:[
      {q:"WHERE is used to...", opts:["Choose which columns are returned","Choose which rows are returned","Join two tables","Rename a column"], correct:1, exp:"WHERE filters rows based on a condition."},
      {q:"To compare against a NULL value in SQL, you should use...", opts:["= NULL","IS NULL","== NULL","!NULL"], correct:1, exp:"NULL comparisons require IS NULL / IS NOT NULL, not =."},
      {q:"A precise WHERE clause is especially useful for QA because...", opts:["It's never useful","It lets you target the exact row relevant to a specific bug report quickly","It always returns every row","It replaces the need for a database entirely"], correct:1, exp:"Targeted filtering speeds up focused investigation significantly."}
    ]
  },
  {
    id:"c8", num:8, title:"Sorting &amp; Limiting: ORDER BY &amp; LIMIT", eyebrow:"Sector: SQL Lab",
    badge:"Sort Master",
    story:"The Handler: <b>\u201cRaw results in random order aren't very useful. Learn to sort and trim them.\u201d</b>",
    objectives:["Use ORDER BY to sort query results","Use LIMIT to cap the number of rows returned","Combine both to answer 'top N' style questions"],
    explainHTML:`
      <p><strong>ORDER BY</strong> sorts results by a column, ascending (<code>ASC</code>, the default) or descending (<code>DESC</code>). <strong>LIMIT</strong> caps how many rows come back. Together, <code>ORDER BY price ASC LIMIT 3</code> answers 'what are the 3 cheapest products?' directly.</p>`,
    tip:"Testing pagination? ORDER BY combined with LIMIT and OFFSET is exactly how the API itself likely implements it — understanding this helps you verify pagination correctness at the database level too.",
    mistake:"Forgetting ORDER BY before LIMIT — without an explicit sort, 'the first 3 rows' is not a reliable or meaningful result.",
    example:"NimbusCart's product search API's sortBy=price&limit=3 (from the API module) is doing essentially this exact SQL under the hood.",
    activity:{ type:"sqllab", instructions:"Write a query that retrieves the 3 cheapest products, sorted from cheapest to most expensive.",
      task:"Retrieve the 3 cheapest products, sorted cheapest first.",
      starter:"", hint:"SELECT * FROM products ORDER BY price ASC LIMIT 3;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 3) return {ok:false, msg:"Expected exactly 3 rows back — check your LIMIT."};
        const prices = result.rows.map(r=>Number(r.price));
        const sorted = prices.every((p,i)=> i===0 || p >= prices[i-1]);
        if(!sorted) return {ok:false, msg:"Rows aren't sorted cheapest-first — check your ORDER BY direction."};
        if(Math.abs(prices[0] - 19.99) > 0.01) return {ok:false, msg:"The cheapest product should be $19.99 — double check you're sorting ascending."};
        return {ok:true, msg:"Correct — the 3 cheapest products, properly sorted."};
      }},
    quiz:[
      {q:"ORDER BY price DESC sorts...", opts:["Cheapest first","Most expensive first","Alphabetically","Randomly"], correct:1, exp:"DESC means descending — highest values first."},
      {q:"LIMIT is used to...", opts:["Sort results","Cap the number of rows returned","Filter by a condition","Rename a table"], correct:1, exp:"LIMIT restricts how many rows come back."},
      {q:"Why is ORDER BY important before using LIMIT?", opts:["LIMIT counts from the last row that was inserted into the table","Without it, the first N rows can be any rows","LIMIT doesn't work without ORDER BY","ORDER BY is required by SQL syntax"], correct:1, exp:"An unsorted LIMIT gives an arbitrary, unreliable subset."}
    ]
  },
  {
    id:"c9", num:9, title:"Modifying Data: INSERT, UPDATE &amp; DELETE", eyebrow:"Sector: SQL Lab",
    badge:"Data Modifier",
    story:"The Handler: <b>\u201cSELECT only reads. These three commands actually change what's stored. Use them carefully.\u201d</b>",
    objectives:["Use INSERT to add a new row","Understand UPDATE modifies existing rows matching a condition","Understand DELETE removes rows matching a condition"],
    explainHTML:`
      <p><strong>INSERT</strong> adds a new row: <code>INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (...);</code>. <strong>UPDATE</strong> modifies existing rows matching a WHERE condition. <strong>DELETE</strong> removes rows matching a WHERE condition. All three are real, permanent changes — which is exactly why this module's Lab runs against an isolated database, safely separate from NimbusCart's live app data.</p>`,
    tip:"Always write and double-check the WHERE clause on an UPDATE or DELETE before running it — an UPDATE or DELETE with no WHERE clause at all affects every single row in the table.",
    mistake:"Running UPDATE or DELETE without a WHERE clause, accidentally modifying or wiping an entire table instead of the one intended row.",
    example:"UPDATE products SET stock = stock - 1 WHERE id = 4; is exactly the kind of statement that runs behind the scenes when a checkout succeeds.",
    activity:{ type:"sqllab", instructions:"Insert a new review for product #7 (4K Streaming Stick) from user #3 (Omar Nasser): rating 5, comment 'Works great with my TV.'",
      task:"Insert a new 5-star review for product #7 from user #3 with the comment 'Works great with my TV.'",
      starter:"", hint:"INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (7, 3, 5, 'Works great with my TV.');",
      validate: async ({result, runSQL})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        const check = await runSQL("SELECT COUNT(*) as c FROM reviews WHERE product_id = 7 AND user_id = 3 AND rating = 5");
        if(check.rows && check.rows[0] && Number(check.rows[0].c) >= 1) return {ok:true, msg:"Review inserted and verified with a follow-up SELECT."};
        return {ok:false, msg:"No matching review found yet — check your INSERT statement's table and values."};
      }},
    quiz:[
      {q:"Which statement adds a brand-new row to a table?", opts:["SELECT","UPDATE","INSERT","DELETE"], correct:2, exp:"INSERT creates new rows."},
      {q:"An UPDATE or DELETE with no WHERE clause affects...", opts:["Nothing at all","Every single row in the table","Only the first row","Only rows created today"], correct:1, exp:"Without a WHERE clause, the statement applies to the entire table — a common, serious mistake."},
      {q:"You need to practise DELETE statements. Where should you run them?", opts:["On production, inside a transaction that you plan to roll back","On a separate copy of the data","On the shared test database, late in the day when it is quiet","On production, after you make a backup of the affected table"], correct:1, exp:"A separate copy means that a mistake costs nothing. The SQL lab in this course works the same way."}
    ]
  },
  {
    id:"c10", num:10, title:"Aggregate Functions", eyebrow:"Sector: SQL Lab",
    badge:"Aggregation Analyst",
    story:"The Handler: <b>\u201cSometimes you don't want individual rows — you want one number that summarizes them all.\u201d</b>",
    objectives:["Use COUNT to count rows","Use SUM and AVG for numeric totals and averages","Use MIN and MAX to find extremes"],
    explainHTML:`
      <p><strong>Aggregate functions</strong> summarize many rows into a single value: <code>COUNT(*)</code> counts rows, <code>SUM(column)</code> totals a numeric column, <code>AVG(column)</code> averages it, and <code>MIN</code>/<code>MAX</code> find the smallest/largest value.</p>`,
    tip:"Aggregate functions are perfect for quick data-integrity sanity checks — like confirming an order's total roughly matches the sum of its line items.",
    mistake:"Forgetting that aggregate functions ignore NULL values by default, which can quietly skew an AVG or COUNT if some rows have missing data.",
    example:"SUM(order_items.quantity * order_items.unit_price) is exactly how you'd verify an order's stored total is actually correct.",
    activity:{ type:"sqllab", instructions:"Write a query that finds the total number of products and the average price, across the whole catalog, in one query.",
      task:"Find the total number of products, and the average product price, in one query.",
      starter:"", hint:"SELECT COUNT(*) as total, AVG(price) as avg_price FROM products;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 1) return {ok:false, msg:"Expected exactly one summary row back — make sure you're not grouping by anything."};
        const row = result.rows[0];
        const totalKey = Object.keys(row).find(k=> Number(row[k])===8);
        const avgKey = Object.keys(row).find(k=> Math.abs(Number(row[k]) - 77.6825) < 1);
        if(!totalKey) return {ok:false, msg:"Couldn't find a total count of 8 — check your COUNT(*)."};
        if(!avgKey) return {ok:false, msg:"Couldn't find the correct average price (~$77.68) — check your AVG(price)."};
        return {ok:true, msg:"Correct — 8 products, average price around $77.68."};
      }},
    quiz:[
      {q:"COUNT(*) returns...", opts:["The sum of a column","The number of rows","The average of a column","The largest value in a column"], correct:1, exp:"COUNT(*) counts rows."},
      {q:"Aggregate functions by default...", opts:["Include NULL values in the calculation","Ignore NULL values, which can skew results if unaccounted for","Always return zero","Only work on text columns"], correct:1, exp:"NULLs are excluded by default from most aggregate calculations."},
      {q:"SUM(quantity * unit_price) across order_items is useful for...", opts:["Nothing testing-related","Checking a stored order total against its lines","Finding the products that have not been ordered since the last sale","Deleting old orders"], correct:1, exp:"This is a classic data-integrity reconciliation check."}
    ]
  },
  {
    id:"c11", num:11, title:"GROUP BY &amp; HAVING", eyebrow:"Sector: SQL Lab",
    badge:"Grouping Specialist",
    story:"The Handler: <b>\u201cAggregates get more powerful once you can summarize by group, not just the whole table.\u201d</b>",
    objectives:["Use GROUP BY to summarize data per category","Use HAVING to filter on an aggregated value","Distinguish HAVING from WHERE"],
    explainHTML:`
      <p><strong>GROUP BY</strong> groups rows sharing a value and lets you aggregate within each group — like counting products per category. <strong>HAVING</strong> filters those grouped results based on the aggregate itself (like 'only categories with more than 1 product') — <code>WHERE</code> can't do this, since WHERE filters rows before grouping happens.</p>`,
    tip:"If your filter condition involves an aggregate function like COUNT() or SUM(), it belongs in HAVING, not WHERE.",
    mistake:"Trying to use WHERE COUNT(*) > 1 — this is invalid SQL; aggregate filtering after grouping requires HAVING.",
    example:"GROUP BY category_id HAVING COUNT(*) > 1 finds categories with more than one product — a common real reporting query.",
    activity:{ type:"sqllab", instructions:"Find each category's product count, but only show categories with more than 1 product.",
      task:"Group products by category_id, and only show categories with more than 1 product.",
      starter:"", hint:"SELECT category_id, COUNT(*) as product_count FROM products GROUP BY category_id HAVING COUNT(*) > 1;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 2) return {ok:false, msg:"Expected exactly 2 categories back — check your HAVING condition."};
        const countKey = result.columns.find(c=> c.toLowerCase().includes("count"));
        if(!countKey || !result.rows.every(r=> Number(r[countKey]) > 1)) return {ok:false, msg:"Some returned categories don't actually have more than 1 product — check HAVING COUNT(*) > 1."};
        return {ok:true, msg:"Correct — found the 2 categories with more than one product."};
      }},
    quiz:[
      {q:"GROUP BY is used to...", opts:["Sort the rows by a value before they are shown","Collect rows that share a value","Filter rows before grouping","Delete duplicate rows"], correct:1, exp:"GROUP BY enables per-group aggregation."},
      {q:"Why can't WHERE filter on COUNT(*) > 1?", opts:["COUNT(*) returns text, and WHERE can only compare numbers and dates","The count does not exist until rows are grouped","COUNT(*) is invalid in SQL","WHERE only works on text columns"], correct:1, exp:"HAVING exists specifically because WHERE runs too early for aggregate filtering."},
      {q:"HAVING is used to...", opts:["Sort grouped results","Filter groups by an aggregate","Filter single rows before they are put in groups","Create an index"], correct:1, exp:"HAVING filters after grouping/aggregation, unlike WHERE."}
    ]
  },
  {
    id:"c12", num:12, title:"INNER JOIN", eyebrow:"Sector: SQL Lab",
    badge:"Join Operative",
    story:"The Handler: <b>\u201cReal answers usually live across more than one table. Time to combine them.\u201d</b>",
    objectives:["Understand INNER JOIN combines matching rows from two tables","Write a JOIN connecting order_items to products","Recognize INNER JOIN only returns rows with a match on both sides"],
    explainHTML:`
      <p>An <strong>INNER JOIN</strong> combines rows from two tables based on a matching column — typically a foreign key matching a primary key. It only returns rows where a match exists on <em>both</em> sides. <code>order_items INNER JOIN products ON products.id = order_items.product_id</code> lets you see each order item alongside its actual product title.</p>`,
    tip:"If a JOIN unexpectedly returns fewer rows than you'd expect, check for rows on either side with no matching counterpart — INNER JOIN silently excludes them.",
    mistake:"Forgetting the ON clause, which usually produces a confusing 'cross join' — every row from one table matched with every row from the other.",
    example:"NimbusCart's own GET /api/orders/:id endpoint (from the API module) performs essentially this exact JOIN internally.",
    activity:{ type:"sqllab", instructions:"List each order item together with the product's title, using an INNER JOIN.",
      task:"Join order_items to products to show each order item's quantity, unit_price, and the product's title.",
      starter:"", hint:"SELECT order_items.*, products.title FROM order_items INNER JOIN products ON products.id = order_items.product_id;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 2) return {ok:false, msg:"Expected exactly 2 rows (the seeded order items) — check your JOIN condition."};
        if(!result.columns.some(c=>c.toLowerCase().includes("title"))) return {ok:false, msg:"Make sure your SELECT includes the product's title column."};
        return {ok:true, msg:"Correct — order items successfully joined with their product titles."};
      }},
    quiz:[
      {q:"INNER JOIN returns...", opts:["Every row from both tables regardless of a match","Only rows where a match exists on both sides","Only rows from the first table","Only rows from the second table"], correct:1, exp:"INNER JOIN requires a match on both sides to include a row."},
      {q:"What commonly happens if you forget the ON clause in a JOIN?", opts:["The query fails to run entirely","Every row is paired with every other row","It silently returns zero rows","The database matches the two tables by their first column instead"], correct:1, exp:"A missing ON clause typically produces a full cross join of every combination."},
      {q:"Why might a JOIN return fewer rows than expected?", opts:["JOINs always return every row","INNER JOIN drops rows that have no match","JOINs are randomized","INNER JOIN removes rows that hold the same value more than once"], correct:1, exp:"Unmatched rows are exactly what INNER JOIN leaves out."}
    ]
  },
  {
    id:"c13", num:13, title:"LEFT JOIN", eyebrow:"Sector: SQL Lab",
    badge:"Completeness Checker",
    story:"The Handler: <b>\u201cSometimes you need to see EVERYTHING from one side, matches or not. That's LEFT JOIN.\u201d</b>",
    objectives:["Understand LEFT JOIN keeps every row from the left table","Recognize unmatched rows show NULL for the right table's columns","Know that SQLite treats RIGHT/FULL JOIN as less commonly needed, conceptual variants"],
    explainHTML:`
      <p>A <strong>LEFT JOIN</strong> keeps every row from the left (first) table, whether or not a match exists on the right — unmatched rows simply show <code>NULL</code> for the right table's columns. This is exactly how you'd find products with zero reviews, since an INNER JOIN would silently exclude them entirely.</p>`,
    tip:"LEFT JOIN combined with 'WHERE right_table.id IS NULL' is the classic pattern for finding orphaned or missing related records — you'll use this exact pattern investigating the Final Boss mission.",
    mistake:"Using INNER JOIN when you actually need to see unmatched rows too — INNER JOIN would silently hide exactly the gap you're trying to find.",
    example:"LEFT JOIN products to reviews reveals which products have never been reviewed at all — they simply show NULL in the rating column.",
    activity:{ type:"sqllab", instructions:"List every product together with any reviews it has, INCLUDING products with zero reviews, using a LEFT JOIN.",
      task:"Left join products to reviews so every product appears, even ones with no reviews at all.",
      starter:"", hint:"SELECT products.title, reviews.rating FROM products LEFT JOIN reviews ON reviews.product_id = products.id;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 9) return {ok:false, msg:"Expected 9 rows total (8 products, with product #1 appearing twice for its 2 reviews) — check you used LEFT JOIN, not INNER JOIN."};
        return {ok:true, msg:"Correct — every product appears, including ones with zero reviews."};
      }},
    quiz:[
      {q:"A LEFT JOIN guarantees...", opts:["Only matched rows appear","Every row from the left table appears, matched or not","Every row from the right table appears","No rows appear if there's any mismatch"], correct:1, exp:"LEFT JOIN preserves every left-table row regardless of a match."},
      {q:"An unmatched row in a LEFT JOIN shows what for the right table's columns?", opts:["Zero","An empty string","NULL","The word 'missing'"], correct:2, exp:"Unmatched columns from the right table appear as NULL."},
      {q:"LEFT JOIN + WHERE right.id IS NULL is a classic pattern for...", opts:["Finding records that appear in both tables at once","Finding records with a missing partner","Deleting duplicate rows","Creating an index"], correct:1, exp:"This pattern surfaces exactly the rows with no matching counterpart."}
    ]
  },
  {
    id:"c14", num:14, title:"Subqueries", eyebrow:"Sector: SQL Lab",
    badge:"Nested Query Analyst",
    story:"The Handler: <b>\u201cSometimes a query needs the result of another query first. That's a subquery.\u201d</b>",
    objectives:["Understand a subquery as a query nested inside another","Use a subquery to compare against a calculated value","Recognize when a subquery is the cleanest solution"],
    explainHTML:`
      <p>A <strong>subquery</strong> is a query nested inside another query, often used when a condition depends on a calculated value. <code>WHERE price &gt; (SELECT AVG(price) FROM products)</code> finds products priced above the catalog's own average — calculated on the fly.</p>`,
    tip:"If you catch yourself running two separate queries and manually comparing the results, that's usually a sign a single subquery could do it in one step.",
    mistake:"Hardcoding a value (like an average) that was manually calculated once, instead of using a subquery — a hardcoded value silently goes stale the moment the underlying data changes.",
    example:"Finding products priced above the catalog average is a genuinely realistic reporting question that only a subquery answers cleanly.",
    activity:{ type:"sqllab", instructions:"Find all products priced above the catalog's average price, using a subquery.",
      task:"Find every product priced above the average price of all products, using a subquery.",
      starter:"", hint:"SELECT * FROM products WHERE price > (SELECT AVG(price) FROM products);",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 3) return {ok:false, msg:"Expected exactly 3 products above the average price — check your subquery."};
        return {ok:true, msg:"Correct — found the 3 products priced above the catalog average."};
      }},
    quiz:[
      {q:"A subquery is...", opts:["A query that never returns results","A query nested inside another query","A type of table","A syntax error"], correct:1, exp:"Subqueries are nested queries used within a larger query."},
      {q:"Why use a subquery instead of a hardcoded average value?", opts:["Hardcoded values are always better","It is calculated again each time you run it","Subqueries are always faster","It is calculated once and saved, so later runs of the query are faster"], correct:1, exp:"Subqueries stay accurate automatically; hardcoded values can silently go stale."},
      {q:"WHERE price > (SELECT AVG(price) FROM products) finds...", opts:["The cheapest product only","Products priced above the catalog's own average","Every product in the catalog","Products with a NULL price"], correct:1, exp:"The subquery calculates the average, then the outer query filters against it."}
    ]
  },
  {
    id:"c15", num:15, title:"CASE Statements", eyebrow:"Sector: SQL Lab",
    badge:"Conditional Logic Analyst",
    story:"The Handler: <b>\u201cSometimes you need if/else logic right inside a query. That's what CASE is for.\u201d</b>",
    objectives:["Use a CASE statement to add conditional logic to a query","Label rows into categories based on a value","Recognize CASE as SQL's if/else equivalent"],
    explainHTML:`
      <p>A <strong>CASE</strong> statement adds conditional (if/else-style) logic directly inside a query, evaluated per row: <code>CASE WHEN price &lt; 30 THEN 'Budget' WHEN price &lt;= 100 THEN 'Standard' ELSE 'Premium' END</code>.</p>`,
    tip:"CASE statements are great for turning raw data into a human-readable report column directly in SQL, without post-processing the results in code afterward.",
    mistake:"Forgetting the ELSE branch, which causes rows that match no WHEN condition to silently return NULL instead of a clear label.",
    example:"Labeling products by price tier (Budget/Standard/Premium) with CASE turns a raw price list into an instantly readable report.",
    activity:{ type:"sqllab", instructions:"Label each product as 'Budget' (under $30), 'Standard' ($30\u2013$100), or 'Premium' (over $100), using a CASE statement.",
      task:"Add a CASE statement labeling each product's price tier as Budget, Standard, or Premium.",
      starter:"", hint:"SELECT title, price, CASE WHEN price < 30 THEN 'Budget' WHEN price <= 100 THEN 'Standard' ELSE 'Premium' END as tier FROM products;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 8) return {ok:false, msg:"Expected all 8 products labeled — make sure you're not filtering any out."};
        const tierKey = result.columns.find(c=> ["tier","label","price_tier"].includes(c.toLowerCase()));
        if(!tierKey) return {ok:false, msg:"Couldn't find your CASE column — make sure to alias it, e.g. 'as tier'."};
        const tiers = result.rows.map(r=>r[tierKey]);
        if(!tiers.includes("Premium") || !tiers.includes("Budget")) return {ok:false, msg:"Expected both 'Budget' and 'Premium' to appear — check your CASE thresholds."};
        return {ok:true, msg:"Correct — every product labeled with the right price tier."};
      }},
    quiz:[
      {q:"A CASE statement in SQL is best compared to...", opts:["A filter that removes rows before sorting","If/else logic for each row","A JOIN","A subquery only"], correct:1, exp:"CASE brings conditional branching logic directly into a query."},
      {q:"Forgetting the ELSE branch in a CASE statement causes...", opts:["The label of the last WHEN for all of the remaining rows","NULL for rows that match no condition","The query to return no rows at all","Nothing — ELSE is never needed"], correct:1, exp:"Without ELSE, unmatched rows fall through to NULL."},
      {q:"CASE statements are especially useful for...", opts:["Combining rows from two tables that have no key in common","Turning raw values into readable labels","Creating new tables","Enforcing foreign keys"], correct:1, exp:"CASE lets you generate readable categorical labels straight from SQL."}
    ]
  },
  {
    id:"c16", num:16, title:"Views &amp; CTEs", eyebrow:"Sector: SQL Lab",
    badge:"View Architect",
    story:"The Handler: <b>\u201cA complex query you'll reuse constantly deserves a name. That's exactly what a View gives it.\u201d</b>",
    objectives:["Understand a View as a saved, reusable named query","Create a real view in the database","Understand a CTE as a temporary, named result used within one query"],
    explainHTML:`
      <p>A <strong>View</strong> is a saved query stored under a name, which you can then query just like a regular table: <code>CREATE VIEW cheap_products AS SELECT * FROM products WHERE price &lt; 30;</code> then simply <code>SELECT * FROM cheap_products;</code>. A <strong>CTE</strong> (<code>WITH ... AS (...)</code>) is similar, but temporary and scoped to just one query.</p>`,
    tip:"Views are great for standardizing a complex, frequently-repeated validation query so the whole QA team runs the exact same definition, instead of everyone rewriting slightly different versions.",
    mistake:"Recreating the same complex query by hand repeatedly across many test scripts instead of saving it once as a View.",
    example:"A QA team might maintain a low_stock_products view so anyone can quickly check SELECT * FROM low_stock_products; instead of rewriting the underlying logic each time.",
    activity:{ type:"sqllab", instructions:"Create a view called cheap_products, containing every product priced under $30.",
      task:"Create a view named cheap_products, containing products priced under $30.",
      starter:"", hint:"CREATE VIEW cheap_products AS SELECT * FROM products WHERE price < 30;",
      validate: async ({result, runSQL})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        const check = await runSQL("SELECT COUNT(*) as c FROM cheap_products");
        if(check.error) return {ok:false, msg:"Couldn't query cheap_products back — make sure the view was created with exactly that name."};
        if(Number(check.rows[0].c) !== 2) return {ok:false, msg:"Expected the view to contain exactly 2 products — check your WHERE condition."};
        return {ok:true, msg:"Correct — cheap_products view created and verified."};
      }},
    quiz:[
      {q:"A View is best described as...", opts:["A temporary table that disappears after one query","A saved, named query you can select from like a table","A type of index","A backup of a table"], correct:1, exp:"Views are saved, reusable named queries."},
      {q:"A CTE (WITH ... AS) differs from a View because it's...", opts:["Permanent and saved to the database","Temporary and scoped to just the one query it's used in","Identical to a View in every way","Only usable in DELETE statements"], correct:1, exp:"CTEs exist only for the duration of the single query using them."},
      {q:"Why create a View for a frequently-repeated complex query?", opts:["It's never worth the effort","Everyone uses the same definition","The database keeps older results for comparison","Views replace the need for tables"], correct:1, exp:"A shared View avoids subtly inconsistent, hand-copied query logic across a team."}
    ]
  },
  {
    id:"c17", num:17, title:"Transactions &amp; ACID", eyebrow:"Sector: Data Integrity",
    badge:"Integrity Guardian",
    story:"The Handler: <b>\u201cA checkout touches multiple tables at once. If it fails halfway, the database better not end up half-broken.\u201d</b>",
    objectives:["Understand a transaction as a group of operations that succeed or fail together","Recall the four ACID properties conceptually","Recognize why checkout specifically needs transactional safety"],
    explainHTML:`
      <p>A <strong>transaction</strong> groups multiple operations so they all succeed together, or all roll back together if anything fails — never left half-done. <strong>ACID</strong> summarizes the guarantees: <strong>A</strong>tomicity (all-or-nothing), <strong>C</strong>onsistency (valid state before and after), <strong>I</strong>solation (concurrent transactions don't interfere), <strong>D</strong>urability (once committed, it's permanently saved).</p>`,
    tip:"When testing any multi-step operation like checkout, deliberately test what happens if it fails partway through — a correct system rolls back cleanly, leaving no partial mess behind.",
    mistake:"Assuming a failed operation simply 'does nothing' — without proper transaction handling, a failure partway through can leave some tables updated and others not, corrupting the data.",
    example:"If payment fails during NimbusCart's checkout, a transaction ensures the order and order_items records are never created at all — not a half-created, broken order.",
    activity:{ type:"decision", instructions:"Decide what the correct, safe behavior should be.",
      scenario:"During checkout, the order and order_items rows are successfully created, but the payment step then fails. What should a properly transactional system do?",
      options:[
        {label:"Keep the order and order_items rows as-is, since they were already created successfully", correct:false, feedback:"Incorrect — this leaves a broken, paid-for-nothing order in the database, exactly the kind of corruption transactions exist to prevent."},
        {label:"Roll back the entire transaction, so the order and order_items are removed as if checkout never started", correct:true, feedback:"Correct — atomicity means all steps succeed together or none of them do."},
        {label:"Leave it for a human to manually clean up later", correct:false, feedback:"Incorrect — relying on manual cleanup after every failure isn't a safe, scalable design."}
      ]},
    quiz:[
      {q:"A transaction groups operations so that...", opts:["Each operation is independent of the others","They all succeed together, or all roll back together","Only the first operation matters","They run in a random order"], correct:1, exp:"Transactions provide all-or-nothing guarantees across grouped operations."},
      {q:"In ACID, the 'A' stands for...", opts:["Availability","Atomicity","Accuracy","Authorization"], correct:1, exp:"Atomicity means all-or-nothing execution."},
      {q:"Why does checkout specifically need transactional safety?", opts:["It doesn't — checkout is simple","It changes several tables that must agree","Transactions only matter for reads","It is the slowest query, so other users have to wait until it is done"], correct:1, exp:"Multi-table operations are exactly where transactions matter most."}
    ]
  },
  {
    id:"c18", num:18, title:"Indexes &amp; Constraints", eyebrow:"Sector: Data Integrity",
    badge:"Integrity Auditor",
    story:"The Handler: <b>\u201cTwo more tools: one makes queries fast, the other keeps bad data out entirely.\u201d</b>",
    objectives:["Understand indexes as a way to speed up lookups","Understand constraints as rules the database enforces automatically","Distinguish PRIMARY KEY, FOREIGN KEY, UNIQUE, and NOT NULL constraints"],
    explainHTML:`
      <p>An <strong>index</strong> is a data structure that speeds up lookups on a column, much like a book's index avoids reading every page. A <strong>constraint</strong> is a rule the database enforces automatically — <code>PRIMARY KEY</code> and <code>UNIQUE</code> both prevent duplicates, <code>FOREIGN KEY</code> enforces valid relationships, and <code>NOT NULL</code> prevents a column from ever being left empty.</p>`,
    tip:"If a query filtering on a specific column feels unusually slow on a large table, checking whether that column is indexed is one of the first things worth investigating.",
    mistake:"Assuming application-level validation alone is enough, without database-level constraints as a real, unbypassable backstop against bad data.",
    example:"NimbusCart's users.email UNIQUE constraint is the real reason a duplicate registration correctly returns 409 Conflict, no matter what the frontend does or doesn't check.",
    activity:{ type:"matching", instructions:"Click a constraint or concept, then click its correct definition.",
      pairs:[
        {term:"Index", def:"A structure that speeds up lookups on a column, like a book's index"},
        {term:"UNIQUE Constraint", def:"Ensures no two rows can share the same value in that column"},
        {term:"NOT NULL Constraint", def:"Prevents a column from ever being left empty"},
        {term:"FOREIGN KEY Constraint", def:"Ensures a column's value always matches a real row in another table"}
      ]},
    quiz:[
      {q:"An index primarily exists to...", opts:["Prevent duplicate data","Speed up lookups on a column","Enforce relationships between tables","Encrypt sensitive data"], correct:1, exp:"Indexes speed up queries, much like a book's index."},
      {q:"A UNIQUE constraint on users.email means...", opts:["Emails can repeat freely","The database refuses a repeated email","The database replaces the old row when an email is repeated","Email must always be lowercase"], correct:1, exp:"UNIQUE prevents duplicate values in that column, guaranteed by the database."},
      {q:"Why not rely on application-level validation alone?", opts:["Application validation is always sufficient","A bug in the application can skip its checks", "Constraints slow down every query significantly","The application cannot read the data types of the database columns"], correct:1, exp:"Constraints enforce rules at the database level regardless of application bugs."}
    ]
  },
  {
    id:"c19", num:19, title:"Database Testing Fundamentals", eyebrow:"Sector: Database Testing",
    badge:"Validation Specialist",
    story:"The Handler: <b>\u201cNow put it all together. This is what 'database testing' actually means, day to day.\u201d</b>",
    objectives:["Understand database testing as validating data directly, not just through the UI or API","Recognize common database validation scenarios","Apply SQL to confirm an action had the correct real effect"],
    explainHTML:`
      <p><strong>Database testing</strong> means writing SQL to directly confirm that an action produced the correct real effect in storage — not just that the UI or API claimed success. A checkout succeeding in the UI is not proof enough; querying the orders and order_items tables directly confirms it actually happened correctly.</p>`,
    tip:"Whenever a test involves data being created, updated, or deleted, a quick direct database query is the most reliable way to confirm it actually happened as expected.",
    mistake:"Trusting a 201 Created response alone as proof data was saved correctly, without ever directly confirming it in the database.",
    example:"After a successful checkout, querying SELECT * FROM orders WHERE user_id = 2 ORDER BY id DESC LIMIT 1; directly confirms the real order that was actually created.",
    activity:{ type:"decision", instructions:"Decide the correct database validation approach.",
      scenario:"You just tested checkout through the UI, and it showed a success message. What's the most thorough way to confirm the order was actually created correctly?",
      options:[
        {label:"Trust the UI's success message — that's enough proof", correct:false, feedback:"Incorrect — a UI success message can be wrong or misleading; it isn't direct proof of what's actually stored."},
        {label:"Query the orders and order_items tables directly to confirm the real records exist with correct values", correct:true, feedback:"Correct — direct database validation is the most reliable confirmation of what actually happened."},
        {label:"Assume it worked since no error appeared anywhere", correct:false, feedback:"Incorrect — absence of a visible error is not the same as confirmed correct data."}
      ]},
    quiz:[
      {q:"Database testing primarily means...", opts:["Only testing the UI","Checking the stored data directly","Checking that the database server restarts after a failure","Testing only performance"], correct:1, exp:"Database testing confirms the real, stored effect of an action."},
      {q:"Why isn't a 201 Created API response alone sufficient proof of correct data?", opts:["A 201 only means that the request is waiting in a queue on the server","The response can be wrong about what was saved","201 responses never happen","API responses are irrelevant to testing"], correct:1, exp:"Direct data confirmation catches bugs a response alone might miss."},
      {q:"After testing checkout, the most thorough validation approach is to...", opts:["Only check the UI's success message","Look up the new rows in orders and order_items","Repeat the same order twice and compare both of the success messages","Restart the application"], correct:1, exp:"Direct SQL validation confirms the real underlying effect."}
    ]
  },
  {
    id:"c20", num:20, title:"UI vs API vs Database Validation", eyebrow:"Sector: Database Testing",
    badge:"Cross-Layer Validator",
    story:"The Handler: <b>\u201cThree layers, three different kinds of checks. A senior QA engineer knows exactly which layer answers which question.\u201d</b>",
    objectives:["Distinguish what UI validation confirms","Distinguish what API validation confirms","Distinguish what database validation confirms"],
    explainHTML:`
      <p><strong>UI validation</strong> confirms what the user actually sees and can do. <strong>API validation</strong> confirms the contract between client and server — status codes, response shape. <strong>Database validation</strong> confirms what's actually, permanently stored. A truly thorough test often checks all three, since a bug can hide in any single layer while the others look fine.</p>`,
    tip:"When a bug report is hard to pin down, checking all three layers — UI, API, database — quickly narrows down exactly which layer the problem is actually in.",
    mistake:"Assuming that because the API returned the correct response, the database must also be correct — a bug in the database write logic can exist even with a perfectly correct-looking API response.",
    example:"A checkout bug where the UI shows success, the API returns 201, but the orders table is missing the row entirely, can only be caught by checking the database layer directly.",
    activity:{ type:"sorting", instructions:"Sort each validation check into the layer it actually belongs to.",
      buckets:["UI Check","API Check","Database Check"],
      items:[
        {label:"Confirming the 'Order Confirmed' message displays on screen", bucket:0},
        {label:"Confirming POST /api/orders returns status 201", bucket:1},
        {label:"Confirming a new row actually exists in the orders table", bucket:2},
        {label:"Confirming the checkout button is clickable and visible", bucket:0},
        {label:"Confirming the response body includes the correct order total", bucket:1},
        {label:"Confirming order_items rows match exactly what was in the cart", bucket:2}
      ]},
    quiz:[
      {q:"UI validation primarily confirms...", opts:["What's stored in the database","What the user actually sees and can do","The HTTP status code","Nothing useful"], correct:1, exp:"UI validation checks the user-facing experience."},
      {q:"API validation primarily confirms...", opts:["The stored rows and the constraints that protect them","The status codes and the shape of the response","Only database structure","Nothing measurable"], correct:1, exp:"API validation checks the client-server contract."},
      {q:"Why check all three layers when investigating a hard-to-pin-down bug?", opts:["It's unnecessary — one layer is always enough","A bug can hide in any single layer while the others look completely fine","Checking multiple layers always wastes time","UI, API, and database always fail together"], correct:1, exp:"Layer-by-layer checking is exactly how you isolate which layer actually has the bug."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"sqllab", label:"Stage 1 — Establish a Baseline",
    intro:"Customers report that completed orders sometimes disappear. Start by querying how many confirmed orders currently exist.",
    cfg:{ task:"Count how many orders currently have status = 'confirmed'.",
      starter:"", hint:"SELECT COUNT(*) as c FROM orders WHERE status = 'confirmed';",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 1) return {ok:false, msg:"Expected a single summary row — check your COUNT(*)."};
        return {ok:true, msg:"Baseline established — confirmed order count recorded."};
      }}},
  { key:"sqllab", label:"Stage 2 — Check for Orphaned Order Items",
    intro:"Check whether any order_items reference an order that doesn't actually exist — a classic sign of data corruption.",
    cfg:{ task:"Find any order_items rows whose order_id doesn't match a real row in the orders table.",
      starter:"", hint:"SELECT order_items.* FROM order_items LEFT JOIN orders ON orders.id = order_items.order_id WHERE orders.id IS NULL;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        return {ok:true, msg:"Query executed — "+result.rowCount+" orphaned order_items found. (0 is a healthy result.)"};
      }}},
  { key:"sqllab", label:"Stage 3 — Check for Unexpected Status Values",
    intro:"See every distinct status value currently used in the orders table — an unexpected value here could explain orders that 'disappear' from a status-filtered view.",
    cfg:{ task:"List every distinct status value currently in the orders table.",
      starter:"", hint:"SELECT DISTINCT status FROM orders;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length < 1) return {ok:false, msg:"Expected at least one status value back."};
        return {ok:true, msg:"Status values captured for the investigation."};
      }}},
  { key:"decision", label:"Stage 4 — Form a Hypothesis",
    intro:"Based on what you've found so far, decide the most likely category of root cause worth investigating next.",
    cfg:{ scenario:"No orphaned order_items were found, and only expected status values exist. Customers still report orders 'disappearing' from their view. What's the most likely root cause to investigate next?",
      options:[
        {label:"Orders are being permanently deleted from the database", correct:false, feedback:"Unlikely given your findings — the data itself appears structurally intact, with no orphaned records."},
        {label:"The frontend or API might be filtering by a status value it doesn't fully account for, making valid orders appear missing without actually being deleted", correct:true, feedback:"Correct — with clean underlying data, a display/filtering mismatch between layers is the most likely explanation, exactly the kind of bug UI vs API vs Database validation is built to catch."},
        {label:"The database server ran out of disk space", correct:false, feedback:"Nothing in your investigation so far points to an infrastructure failure like this."}
      ]}},
  { key:"sqllab", label:"Stage 5 — Reconcile a Real Order's Total",
    intro:"As part of a thorough investigation, verify order #1's stored total actually matches the sum of its real order_items.",
    cfg:{ task:"Verify order #1's stored total matches SUM(quantity \u00d7 unit_price) across its order_items.",
      starter:"", hint:"SELECT orders.id, orders.total, SUM(order_items.quantity * order_items.unit_price) as computed_total FROM orders JOIN order_items ON order_items.order_id = orders.id WHERE orders.id = 1 GROUP BY orders.id;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length !== 1) return {ok:false, msg:"Expected exactly one reconciliation row for order #1."};
        const row = result.rows[0];
        const totalKey = Object.keys(row).find(k=>k.toLowerCase()==="total");
        const computedKey = Object.keys(row).find(k=>k.toLowerCase().includes("computed"));
        if(!totalKey || !computedKey) return {ok:false, msg:"Make sure your query selects both the stored total and your computed SUM, aliased clearly."};
        if(Math.abs(Number(row[totalKey]) - Number(row[computedKey])) > 0.01) return {ok:false, msg:"The totals don't match in your query result — double check your JOIN and SUM."};
        return {ok:true, msg:"Confirmed — order #1's total reconciles correctly with its real order_items."};
      }}},
  { key:"decision", label:"Stage 6 — Recommend a Fix",
    intro:"With the data confirmed structurally healthy, recommend the right fix for the reported symptom.",
    cfg:{ scenario:"Given your investigation confirms the underlying data is structurally sound, what's the most appropriate recommended fix for the 'disappearing orders' symptom?",
      options:[
        {label:"Rebuild the entire database from scratch", correct:false, feedback:"Unnecessary and risky — your investigation found no evidence the data itself is broken."},
        {label:"Audit and fix how the frontend/API filters and displays order status values, ensuring every valid status is explicitly handled and visible", correct:true, feedback:"Correct — the data is sound, so the fix belongs in how the display/filtering layer handles status values, not in the database itself."},
        {label:"Tell customers to clear their browser cache", correct:false, feedback:"This doesn't address a real, structural display/filtering gap and would leave the underlying issue unresolved."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Document Your Investigation",
    intro:"Write up your final investigation finding and recommendation for the engineering team.",
    cfg:{
      scenario:"You investigated the 'completed orders sometimes disappear' report: no orphaned order_items, only expected status values, and order #1's total reconciles correctly against its order_items.",
      fields:[
        {key:"title", label:"Finding Title",
          options:[
            {text:"Orders bug", tier:"weak", feedback:"Too vague — doesn't summarize the actual investigation or finding."},
            {text:"Investigated disappearing orders", tier:"ok", feedback:"Better, but doesn't state what was actually found."},
            {text:"Underlying order data confirmed structurally sound; likely a status-filtering display issue, not data loss", tier:"best", feedback:"Specific and states the actual conclusion."}
          ]},
        {key:"steps", label:"Investigation Steps",
          options:[
            {text:"Looked at orders", tier:"weak", feedback:"No real detail on what was actually checked."},
            {text:"Ran some queries on orders and order_items", tier:"ok", feedback:"Better, but not specific about which checks were performed."},
            {text:"1) Counted confirmed orders as a baseline 2) Checked for orphaned order_items via LEFT JOIN 3) Reviewed distinct status values 4) Reconciled order #1's total against its order_items", tier:"best", feedback:"Precise, numbered, and fully reproducible."}
          ]},
        {key:"rootcause", label:"Root Cause / Recommendation",
          options:[
            {text:"Unknown, needs more investigation", tier:"weak", feedback:"Doesn't reflect the actual conclusion your investigation reached."},
            {text:"Probably a database issue", tier:"ok", feedback:"Contradicted by your own findings — the data checks came back clean."},
            {text:"Data integrity confirmed sound; recommend auditing the frontend/API's status filtering so every valid order status is explicitly and visibly handled", tier:"best", feedback:"Matches your actual findings and gives an actionable next step."}
          ]}
      ]
    }}
];

return {
  lead: "Your eighth assignment as a QA OPS recruit. Learn relational databases and professional SQL, using a real SQL Lab against a real, isolated database.",
  brief: "by the end of this module you'll understand relational database design, be able to write real professional SQL — SELECT, JOIN, GROUP BY, subqueries, and more — and know exactly when and how to validate data directly against a database during QA work.",
  outcomes: ["20 hands-on chapters, most practiced in a real SQL Lab against a real database","A live Database Explorer for inspecting NimbusCart's real schema and data","A realistic Final Boss investigation: \"customers report that completed orders sometimes disappear\""],
  chapters: CHAPTERS,
  final: { title: "The Case of the Disappearing Orders", stages: BOSS_STAGES,
    debrief: "You investigated real order data, checked for orphaned records, reviewed status values, reconciled a real order's total against its line items, formed and tested a hypothesis, and documented a clear, evidence-based recommendation — exactly what a real database detective does." }
};
});
