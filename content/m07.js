/* m07. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m07", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"What is an API?", eyebrow:"Sector: API Foundations",
    badge:"API Recruit",
    story:"The Handler opens the API module — the thickest one yet. <b>\u201cEverything you test from here on talks to a real, running backend, recruit. No more pretend data.\u201d</b>",
    objectives:["Define what an API is","Explain why APIs exist","Recognize NimbusCart's API as a real system you'll test directly"],
    explainHTML:`
      <p>An <strong>API</strong> (Application Programming Interface) is a defined way for one piece of software to request something from another, without needing to know its internal implementation. APIs exist so the frontend (what a shopper sees), backend (business logic), and database (stored data) can each change independently, as long as the contract between them stays consistent.</p>`,
    tip:"Think of an API as a restaurant menu — you don't need to know how the kitchen works, just what you can order and what you'll get back.",
    mistake:"Assuming 'testing the API' means clicking through the website — API testing works directly against the API itself, bypassing the UI entirely.",
    example:"When you view your NimbusCart order history, the frontend doesn't touch the database directly — it calls the Orders API, which does.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"API", def:"A defined way for one piece of software to request something from another"},
        {term:"Client", def:"The program making the request, like a browser or Postman"},
        {term:"Server", def:"The program that receives the request and sends back a response"},
        {term:"Request / Response", def:"The message sent by the client, and the reply sent back by the server"}
      ]},
    quiz:[
      {q:"An API is best described as...", opts:["A user interface for humans only","A defined way for software to ask other software","A shared database that two applications can read from and write to","A programming language"], correct:1, exp:"APIs define how software components request things from each other."},
      {q:"Why do APIs exist?", opts:["So the frontend can read the database without going through a server","So each part can change behind a stable contract","To replace the need for databases","To eliminate the need for testing"], correct:1, exp:"APIs decouple systems so each side can evolve independently."},
      {q:"'Testing the API' means...", opts:["Only clicking through the website UI","Working directly against the API itself, bypassing the UI","Reading the source code only","Testing only the database"], correct:1, exp:"API testing interacts with the API directly, not through the UI."}
    ]
  },
  {
    id:"c2", num:2, title:"Client-Server &amp; REST Architecture", eyebrow:"Sector: API Foundations",
    badge:"Architecture Analyst",
    story:"The Handler: <b>\u201cEvery request you send this module follows the same basic shape. Learn it once, recruit.\u201d</b>",
    objectives:["Describe client-server architecture","Understand REST as an architectural style built on HTTP","Recognize resources and representations"],
    explainHTML:`
      <p>In <strong>client-server architecture</strong>, a client (like a browser or Postman) sends a request over the network to a server, which processes it — often reading or writing to a database — and sends back a response. <strong>REST</strong> (Representational State Transfer) is a style for organizing APIs around resources (like <code>/products</code> or <code>/orders</code>), each accessed with standard HTTP methods.</p>`,
    tip:"A RESTful URL should read like a noun (a resource), not a verb — /products, not /getProducts.",
    mistake:"Designing or expecting endpoints like /getAllProducts instead of the RESTful GET /products — the HTTP method should carry the verb, not the URL.",
    example:"NimbusCart's REST API exposes /api/products as a resource; GET retrieves it, POST creates a new one.",
    activity:{ type:"diagram", instructions:"Click through each stage of a real client-server request.",
      nodes:[
        {label:"Client", detail:"A browser, mobile app, or tool like Postman initiates the interaction."},
        {label:"Request", detail:"The client sends an HTTP request specifying a method, URL, and often headers/body."},
        {label:"Server", detail:"The server receives the request and runs the relevant business logic."},
        {label:"Database", detail:"The server often reads or writes data in a database as part of handling the request."},
        {label:"Response", detail:"The server sends back a status code and (usually) a JSON body describing the result."}
      ]},
    quiz:[
      {q:"In client-server architecture, the client is...", opts:["The machine that stores the data and sends the reply","The program that starts the request","The same thing as the server","A type of HTTP method"], correct:1, exp:"The client is whatever initiates the request."},
      {q:"REST organizes APIs around...", opts:["Verbs in the URL","Resources and standard HTTP methods","Random endpoint names","Functions that are named in the address of each request"], correct:1, exp:"REST treats things like /products as nouns/resources, not verb-based URLs."},
      {q:"A RESTful URL like /getAllProducts is considered...", opts:["The correct RESTful convention","Wrong, because the method already carries the verb","Right, because the address should describe the action being performed","Only used for POST requests"], correct:1, exp:"REST convention puts the action in the HTTP method, not the URL text."}
    ]
  },
  {
    id:"c3", num:3, title:"HTTP Methods &amp; CRUD", eyebrow:"Sector: API Foundations",
    badge:"CRUD Specialist",
    story:"The Handler: <b>\u201cFour methods map to the four things you can do to data. Memorize the pairing, recruit.\u201d</b>",
    objectives:["Map HTTP methods to CRUD operations","Distinguish PUT from PATCH","Recognize DELETE's role"],
    explainHTML:`
      <p><strong>CRUD</strong> = Create, Read, Update, Delete. In REST: <strong>POST</strong> creates, <strong>GET</strong> reads, <strong>PUT</strong> replaces the whole resource, <strong>PATCH</strong> partially updates it, and <strong>DELETE</strong> removes it. NimbusCart's API follows this mapping exactly across Products, Cart, Orders, and Wishlist.</p>`,
    tip:"PUT expects the full resource representation; PATCH expects only the fields that changed — using the wrong one can silently wipe fields you didn't mean to touch.",
    mistake:"Using PUT with only a partial payload, accidentally clearing out fields that weren't included in the request body.",
    example:"Updating just a product's price should typically use PATCH; replacing the entire product record uses PUT.",
    activity:{ type:"matching", instructions:"Click an HTTP method, then click its correct CRUD operation.",
      pairs:[
        {term:"POST", def:"Create — adds a new resource"},
        {term:"GET", def:"Read — retrieves a resource"},
        {term:"PUT / PATCH", def:"Update — replaces or partially modifies a resource"},
        {term:"DELETE", def:"Delete — removes a resource"}
      ]},
    quiz:[
      {q:"Which HTTP method typically creates a new resource?", opts:["GET","POST","DELETE","PATCH"], correct:1, exp:"POST is the conventional 'Create' method in REST."},
      {q:"The key difference between PUT and PATCH is...", opts:["They're identical","PUT replaces the whole resource; PATCH updates only specific fields","PUT is for reading; PATCH is for creating","PATCH always deletes data"], correct:1, exp:"PUT expects a full representation; PATCH expects a partial one."},
      {q:"Sending a partial payload with PUT risks...", opts:["No risk at all","Accidentally clearing fields not included in the request","Automatically merging with existing data","Creating a duplicate resource"], correct:1, exp:"PUT is expected to fully replace — omitted fields may be wiped."}
    ]
  },
  {
    id:"c4", num:4, title:"URLs, Endpoints &amp; Parameters", eyebrow:"Sector: API Foundations",
    badge:"URL Cartographer",
    story:"The Handler: <b>\u201cOne URL, three different jobs. Learn to read each part.\u201d</b>",
    objectives:["Identify an endpoint within a URL","Distinguish path parameters from query parameters","Build a URL using both correctly"],
    explainHTML:`
      <p>An <strong>endpoint</strong> is a specific URL path an API exposes, like <code>/api/products/:id</code>. A <strong>path parameter</strong> (like <code>:id</code>) identifies a specific resource. A <strong>query parameter</strong> (like <code>?page=2&limit=10</code>) modifies the request — filtering, sorting, or paginating — without changing which resource is being addressed.</p>`,
    tip:"Path parameters answer 'which one?'; query parameters answer 'how do you want it?'",
    mistake:"Putting a filter like ?category=Books directly into the path instead of as a query parameter, breaking the REST convention that the path identifies the resource.",
    example:"GET /api/products/4 (path parameter — get product #4) vs GET /api/products?category=Books&sortBy=price (query parameters — filter and sort the collection).",
    activity:{ type:"fillblank", instructions:"Complete this URL so it correctly requests page 2 of the Electronics category, sorted by price.",
      bank:["4","page=2&category=Electronics&sortBy=price","category=4"],
      sentence:["http://localhost:3000/api/products?","BLANK1"],
      answers:{BLANK1:"page=2&category=Electronics&sortBy=price"}},
    quiz:[
      {q:"A path parameter typically identifies...", opts:["How results should be sorted","Which specific resource is being addressed","The response format","The HTTP method"], correct:1, exp:"Path parameters answer 'which one' — a specific resource."},
      {q:"A query parameter is used to...", opts:["Identify a specific resource","Filter, sort or page the results","Replace the HTTP method","Send a new record for the server to store"], correct:1, exp:"Query parameters modify how the request is handled, not which resource it targets."},
      {q:"Why avoid putting a filter directly into the URL path instead of as a query parameter?", opts:["It's actually preferred REST style","The path should identify the resource","Paths can't contain any parameters","Browsers remove any filter that is written into the path"], correct:1, exp:"Filters belong in the query string, not baked into the resource path."}
    ]
  },
  {
    id:"c5", num:5, title:"Headers", eyebrow:"Sector: API Foundations",
    badge:"Header Handler",
    story:"The Handler: <b>\u201cMetadata about the request rides along separately from the actual data. Learn the key ones.\u201d</b>",
    objectives:["Understand the purpose of HTTP headers","Know common request headers (Authorization, Content-Type, Accept)","Recognize headers carry metadata, not the actual resource data"],
    explainHTML:`
      <p><strong>Headers</strong> carry metadata about a request or response — separate from the actual body content. <code>Authorization</code> carries credentials (like a Bearer token). <code>Content-Type</code> tells the server what format the request body is in. <code>Accept</code> tells the server what format the client wants back.</p>`,
    tip:"A request without the correct Content-Type: application/json header can cause a server to misread a perfectly valid JSON body.",
    mistake:"Forgetting to set Content-Type: application/json when sending a JSON body, causing the server to fail to parse it correctly.",
    example:"NimbusCart's protected endpoints require an Authorization: Bearer <token> header — without it, every request gets a 401 Unauthorized.",
    activity:{ type:"matching", instructions:"Click a header, then click its correct purpose.",
      pairs:[
        {term:"Authorization", def:"Carries credentials, like a Bearer token"},
        {term:"Content-Type", def:"Tells the server what format the request body is in"},
        {term:"Accept", def:"Tells the server what format the client wants back"},
        {term:"User-Agent", def:"Identifies the calling client or application"}
      ]},
    quiz:[
      {q:"Headers carry...", opts:["The actual resource data being created","Metadata about the request or response, separate from the body", "Only error messages","Nothing important"], correct:1, exp:"Headers are metadata, distinct from the request/response body content."},
      {q:"The Authorization header commonly carries...", opts:["The request body","Credentials, like a Bearer token","The response status code","The server's IP address"], correct:1, exp:"Authorization is where credentials like tokens are attached."},
      {q:"Forgetting Content-Type: application/json when sending JSON risks...", opts:["The browser converting the JSON body into a plain HTML form","The server failing to read a valid JSON body","Automatic encryption","A faster response"], correct:1, exp:"The server relies on Content-Type to know how to interpret the body."}
    ]
  },
  {
    id:"c6", num:6, title:"Status Codes", eyebrow:"Sector: API Foundations",
    badge:"Code Decoder",
    story:"The Handler: <b>\u201cThree digits tell you almost everything about what just happened. Learn to read them at a glance.\u201d</b>",
    objectives:["Recognize status code ranges (2xx/4xx/5xx)","Know common specific codes","Use status codes to guide debugging"],
    explainHTML:`
      <p><strong>2xx</strong> means success, <strong>4xx</strong> means the client did something wrong (bad input, missing auth), <strong>5xx</strong> means the server itself failed. Memorizing a handful of specific codes — 200, 201, 400, 401, 404, 500 — covers the vast majority of real API testing.</p>`,
    tip:"A 500 error is always worth a bug report — the server should never crash, even on bad input; it should return a clean 4xx instead.",
    mistake:"Treating every non-200 response as automatically 'the API is broken' — many 4xx responses are the API correctly rejecting bad input.",
    example:"Submitting a password that's too short correctly returns 422 Validation Error — that's the API working as intended, not a bug.",
    activity:{ type:"memory", instructions:"Flip two cards to match each status code with its meaning.",
      pairs:[
        {term:"200", def:"OK — the request succeeded"},
        {term:"201", def:"Created — a new resource was made"},
        {term:"400", def:"Bad Request — the request was malformed"},
        {term:"401", def:"Unauthorized — missing or invalid credentials"},
        {term:"404", def:"Not Found — the resource doesn't exist"},
        {term:"500", def:"Internal Server Error — the server itself failed"}
      ]},
    quiz:[
      {q:"A 4xx status code generally means...", opts:["The server is overloaded, so the client should retry","Something is wrong with the request","The request always succeeded","The response is cached"], correct:1, exp:"4xx codes point to a problem with the client's request."},
      {q:"Is every non-200 response automatically a bug?", opts:["No, a response is only a bug if the server also takes too long to send it","No, a 4xx can be the correct answer to bad input","Only 500s count as real responses","Yes, unless it's a 201"], correct:1, exp:"A correct 4xx rejection of invalid input is the API working as intended."},
      {q:"A 500 Internal Server Error should be treated as...", opts:["Normal and expected","Always worth a bug report — servers shouldn't crash even on bad input","The same as a 400","Something only developers need to know about"], correct:1, exp:"5xx errors indicate the server itself failed, which should always be reported."}
    ]
  },
  {
    id:"c7", num:7, title:"JSON Fundamentals", eyebrow:"Sector: Data Formats",
    badge:"JSON Inspector",
    story:"The Handler: <b>\u201cAlmost every response you'll see this module comes back as JSON. Learn to spot when it's broken.\u201d</b>",
    objectives:["Recognize valid JSON syntax","Identify common JSON syntax errors","Understand JSON as the standard format for REST API bodies"],
    explainHTML:`
      <p><strong>JSON</strong> (JavaScript Object Notation) represents data as key-value pairs, using double quotes for keys and string values, colons to separate keys from values, and commas between pairs — with no trailing comma after the last one.</p>`,
    tip:"Nearly every 'my API request failed for no reason' bug turns out to be a JSON syntax mistake in the request body — check the basics first.",
    mistake:"Using single quotes or leaving a trailing comma in a hand-written JSON body, which strict parsers will reject outright.",
    example:'{"name": "Layla", "role": "admin"} is valid; {\'name\': \'Layla\', \'role\': \'admin\',} is not — single quotes and a trailing comma both break it.',
    activity:{ type:"reqreview", instructions:"Click the parts of this JSON body that are actual syntax errors.",
      segments:[
        {text:"{ ", flag:false, static:true},
        {text:"'name'", flag:true},
        {text:": ", flag:false, static:true},
        {text:'"Wireless Earbuds Pro", ', flag:false, static:true},
        {text:'"price": 89.99,', flag:true},
        {text:" }", flag:false, static:true}
      ]},
    quiz:[
      {q:"Valid JSON keys and string values must use...", opts:["Single quotes","Double quotes","No quotes at all","Backticks"], correct:1, exp:"Standard JSON requires double quotes for keys and string values."},
      {q:"A trailing comma after the last key-value pair is...", opts:["Required by JSON","A syntax error that strict parsers will reject","Optional and always accepted","Only allowed in XML"], correct:1, exp:"JSON does not allow a trailing comma before the closing brace."},
      {q:"Why check JSON syntax first when a request 'fails for no reason'?", opts:["Servers skip the authentication step whenever the JSON is not valid","A small syntax slip in the body is a common cause","JSON syntax never causes failures","Only headers can cause failures"], correct:1, exp:"Malformed JSON is one of the most common real-world causes of unexplained request failures."}
    ]
  },
  {
    id:"c8", num:8, title:"Authentication vs Authorization", eyebrow:"Sector: Security",
    badge:"Access Analyst",
    story:"The Handler: <b>\u201cTwo different questions, two different status codes. Never confuse them again.\u201d</b>",
    objectives:["Distinguish authentication (who are you) from authorization (what are you allowed to do)","Connect each to its typical status code (401 vs 403)","Apply this distinction to real API failures"],
    explainHTML:`
      <p><strong>Authentication</strong> answers 'who are you?' — proving identity, typically via login credentials or a token. <strong>Authorization</strong> answers 'what are you allowed to do?' — checking permissions after identity is already established. A failed authentication typically returns <strong>401 Unauthorized</strong>; a failed authorization (valid identity, insufficient permission) typically returns <strong>403 Forbidden</strong>.</p>`,
    tip:"If you're not sure whether a failure is a 401 or 403 issue, ask: 'does the server know who I am?' No token/bad token = 401. Valid token but wrong role = 403.",
    mistake:"Assuming a 403 Forbidden means something is broken with login — it actually means login succeeded, but the authenticated user isn't allowed to do that specific action.",
    example:"A logged-in customer trying to delete a product on NimbusCart gets 403 Forbidden — they're authenticated, just not authorized for that admin-only action.",
    activity:{ type:"decision", instructions:"Decide which status code correctly applies to this scenario.",
      scenario:"A logged-in customer (not an admin) sends DELETE /api/products/3 with a completely valid token. The server recognizes exactly who they are, but rejects the action because customers can't delete products. What status code should this correctly return?",
      options:[
        {label:"401 Unauthorized", correct:false, feedback:"Incorrect — the server DOES know who this user is; their identity was successfully verified."},
        {label:"403 Forbidden", correct:true, feedback:"Correct — the user is authenticated, but not authorized for this specific admin-only action."},
        {label:"500 Internal Server Error", correct:false, feedback:"Incorrect — this isn't a server failure; it's a normal, correct permission rejection."}
      ]},
    quiz:[
      {q:"Authentication answers the question...", opts:["What am I allowed to do?","Who are you?","How fast is the server?","What format is the response?"], correct:1, exp:"Authentication is about verifying identity."},
      {q:"A valid, logged-in user attempting an action their role doesn't permit should typically get...", opts:["401 Unauthorized","403 Forbidden","200 OK","404 Not Found"], correct:1, exp:"Valid identity + insufficient permission = 403 Forbidden."},
      {q:"A 403 Forbidden response means...", opts:["Login itself failed","You are signed in but not allowed to do this","You are not signed in, so the server asks for your credentials","The resource doesn't exist"], correct:1, exp:"403 confirms identity was fine, but permission was not."}
    ]
  },
  {
    id:"c9", num:9, title:"Cookies, Sessions &amp; Tokens", eyebrow:"Sector: Security",
    badge:"Identity Tracker",
    story:"The Handler: <b>\u201cThree different ways to remember who's logged in. NimbusCart uses one of them — learn all three.\u201d</b>",
    objectives:["Define cookies, sessions, and tokens","Understand JWT as a common token format","Recognize NimbusCart's stateless, Bearer-token-based approach"],
    explainHTML:`
      <p>A <strong>cookie</strong> is a small piece of data stored by the browser and sent automatically with requests to the same domain. A <strong>session</strong> is server-side stored state, often referenced by a cookie holding a session ID. A <strong>token</strong> (like a <strong>JWT</strong> — JSON Web Token) is a self-contained, signed piece of data proving identity, which the client must explicitly attach (commonly via an <code>Authorization: Bearer</code> header) — NimbusCart's API uses this stateless token approach.</p>`,
    tip:"Because JWTs are self-contained, the server doesn't need to store session state at all — it just verifies the token's signature on every request.",
    mistake:"Assuming a JWT is encrypted and therefore private — a JWT's payload is only signed, not encrypted, and can be read by anyone who has it (never put secrets inside one).",
    example:"After logging in to NimbusCart, the API returns a JWT the client must store and send as Authorization: Bearer <token> on every subsequent protected request.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Cookie", def:"A small piece of data the browser stores and sends automatically"},
        {term:"Session", def:"Server-side stored state, often referenced by a cookie"},
        {term:"Token", def:"A self-contained, signed piece of data proving identity"},
        {term:"JWT", def:"A common, widely-used token format (JSON Web Token)"}
      ]},
    quiz:[
      {q:"A JWT is best described as...", opts:["Encrypted and completely private","A self-contained, signed piece of data proving identity","A type of cookie only","A database table"], correct:1, exp:"JWTs are signed (verifiable) but not encrypted (not secret)."},
      {q:"Why doesn't a JWT-based API need to store session state?", opts:["It has to store state anyway","The token itself carries what the server must verify","The server saves each token in memory until the user signs out again","It's impossible to verify a JWT"], correct:1, exp:"Self-contained tokens let the server stay stateless."},
      {q:"A common mistake about JWTs is assuming...", opts:["They can be verified","They are encrypted and therefore private","They expire","They are sent in headers"], correct:1, exp:"JWT payloads are signed, not encrypted — never store secrets inside one."}
    ]
  },
  {
    id:"c10", num:10, title:"Request &amp; Response Bodies", eyebrow:"Sector: Data Formats",
    badge:"Payload Builder",
    story:"The Handler: <b>\u201cThe headers are metadata. The body is the actual payload. Learn to build one correctly.\u201d</b>",
    objectives:["Understand the request body as the data sent with POST/PUT/PATCH","Understand the response body as the data returned","Recognize a well-formed request body for a real endpoint"],
    explainHTML:`
      <p>The <strong>request body</strong> carries the actual data being sent — like a new cart item's product and quantity on POST /api/cart. The <strong>response body</strong> carries the data (or error) the server sends back. On NimbusCart's API, both are almost always JSON.</p>`,
    tip:"Before sending a request, check the API documentation for exactly which fields are required in the body — sending extra fields is usually harmless, but missing required ones triggers a 400 or 422.",
    mistake:"Guessing at field names instead of checking documentation, leading to confusing 400 Bad Request responses that are actually just a typo'd key.",
    example:"POST /api/cart requires productId and quantity in the body — omitting productId returns a clear 400 Bad Request explaining exactly what's missing.",
    activity:{ type:"decision", instructions:"Choose the correctly-formed request body for this task.",
      scenario:"You need to add product #4 to your cart, quantity 2, via POST /api/cart. Which request body is correctly formed?",
      options:[
        {label:'{"productId": 4, "quantity": 2}', correct:true, feedback:"Correct — matches the documented field names and correct data types."},
        {label:'{"product": 4, "qty": 2}', correct:false, feedback:"Incorrect field names — the API expects productId and quantity, not product and qty."},
        {label:'{"productId": "4", "quantity": "two"}', correct:false, feedback:"Incorrect types — productId and quantity should be numbers, not strings."}
      ]},
    quiz:[
      {q:"The request body is used to...", opts:["Carry metadata only","Carry the data being sent","Replace the URL entirely","Tell the server which format the reply should use"], correct:1, exp:"The body holds the real payload of data being sent."},
      {q:"A common cause of confusing 400 errors is...", opts:["Correct field names used consistently","Field names that do not match the documentation","Using GET instead of POST","A server that is too busy to handle another request at the moment"], correct:1, exp:"A typo'd or guessed field name is a very common real-world 400 cause."},
      {q:"On NimbusCart's API, request and response bodies are almost always in...", opts:["XML","Plain text","JSON","CSV"], correct:2, exp:"JSON is the standard format used throughout this API."}
    ]
  },
  {
    id:"c11", num:11, title:"Reading API Documentation (Swagger/OpenAPI)", eyebrow:"Sector: Documentation",
    badge:"Docs Navigator",
    story:"The Handler: <b>\u201cA real company hands you documentation, not a tutorial. Learn to read it fast.\u201d</b>",
    objectives:["Understand OpenAPI/Swagger as a standard for documenting REST APIs","Locate required parameters, request bodies, and possible responses in a spec","Use Swagger UI to explore endpoints directly"],
    explainHTML:`
      <p><strong>Swagger UI</strong> renders an <strong>OpenAPI</strong> specification into interactive, browsable documentation — showing every endpoint, its parameters, expected request body shape, and every possible response code. NimbusCart's own API docs are live at <code>/api-docs</code> on the running backend.</p>`,
    tip:"Before writing a single test, skim the full endpoint list in Swagger — it often reveals related endpoints (like DELETE) you might otherwise forget to test.",
    mistake:"Testing only the 'happy path' documented behaviors and skipping the documented error responses (like 409 or 422) that Swagger explicitly lists.",
    example:"NimbusCart's Swagger docs list 422 as a possible response for POST /api/auth/register — a thorough tester deliberately sends invalid data to confirm that response actually happens.",
    activity:{ type:"matching", instructions:"Click a Swagger/OpenAPI term, then click its correct meaning.",
      pairs:[
        {term:"Endpoint", def:"A specific URL path the API exposes, with its supported methods"},
        {term:"Parameter", def:"A documented input, like a path or query value"},
        {term:"Request Body Schema", def:"The documented shape and types expected in the request body"},
        {term:"Response", def:"A documented possible status code and shape the endpoint can return"}
      ]},
    quiz:[
      {q:"Swagger UI is generated from...", opts:["Manually written HTML","An OpenAPI specification","The database schema directly","Nothing — it's written by hand each time"], correct:1, exp:"Swagger UI renders an OpenAPI spec into interactive documentation."},
      {q:"Why skim the full endpoint list before testing?", opts:["It shows which endpoints the developers have already tested","It reveals related endpoints you might forget","Swagger only shows one endpoint at a time","It replaces the need for testing entirely"], correct:1, exp:"A full skim surfaces the complete scope of what needs testing."},
      {q:"A thorough tester using Swagger's documented error responses will...", opts:["Report every documented error as a defect that has to be fixed","Trigger each one to confirm it really happens","Only test the happy path","Assume all error codes are typos"], correct:1, exp:"Documented error responses should be deliberately verified, not assumed."}
    ]
  },
  {
    id:"c12", num:12, title:"Other API Styles", eyebrow:"Sector: API Landscape",
    badge:"Protocol Scout",
    story:"The Handler: <b>\u201cREST isn't the only way APIs are built. Recognize the others by sight.\u201d</b>",
    objectives:["Recognize GraphQL as a query-based alternative to REST","Recognize SOAP as an older, XML-based protocol","Understand WebSockets and gRPC at a conceptual level"],
    explainHTML:`
      <p><strong>GraphQL</strong> lets clients request exactly the fields they need in a single flexible query. <strong>SOAP</strong> is an older, strict, XML-based protocol still used in some enterprise/legacy systems. <strong>WebSockets</strong> keep a connection open for real-time, two-way communication (like live chat or notifications). <strong>gRPC</strong> uses a compact binary format and strict contracts, often for fast service-to-service communication.</p>`,
    tip:"You don't need to master all four — recognizing which style a system uses, and knowing it changes your testing approach, is what actually matters early in your career.",
    mistake:"Trying to test a GraphQL API the exact same way as a REST API, when GraphQL typically uses a single POST endpoint with a query in the body, not many separate resource URLs.",
    example:"NimbusCart's core API is REST; a future real-time order-status-update feature might use WebSockets instead.",
    activity:{ type:"flashcards", instructions:"Flip each card to see a one-line summary of that API style.",
      cards:[
        {front:"GraphQL", back:"Clients request exactly the fields they need in a single flexible query."},
        {front:"SOAP", back:"An older, strict, XML-based protocol, still used in some enterprise/legacy systems."},
        {front:"WebSockets", back:"A connection stays open for real-time, two-way communication."},
        {front:"gRPC", back:"A compact binary format with strict contracts, often used service-to-service."}
      ]},
    quiz:[
      {q:"GraphQL's key characteristic is...", opts:["Clients ask for exactly the fields they need","Each type of data has its own URL and its own set of methods","It has no query language at all","It requires a separate URL per field"], correct:0, exp:"GraphQL's flexible querying is its defining feature."},
      {q:"WebSockets are best suited for...", opts:["One-off, stateless requests","Live, two-way communication","Large file uploads that must survive a lost connection","Replacing databases"], correct:1, exp:"WebSockets keep a connection open for ongoing two-way communication."},
      {q:"Why not test a GraphQL API exactly like a REST API?", opts:["They're always tested identically","It usually has one endpoint, with a query in the body","GraphQL doesn't support testing","It replies with XML, so JSON assertions cannot be used on the response"], correct:1, exp:"GraphQL's single-endpoint, query-based shape changes the testing approach."}
    ]
  },
  {
    id:"c13", num:13, title:"Introduction to the Postman Simulator", eyebrow:"Sector: Hands-On Lab",
    badge:"Lab Operative",
    story:"The Handler: <b>\u201cEnough theory, recruit. Time to send a real request to a real, running server.\u201d</b>",
    objectives:["Send a real HTTP request using the built-in Postman-style simulator","Read a real status code, response time, and response body","Confirm the backend is reachable before testing further"],
    explainHTML:`
      <p>This module's simulator sends real <code>fetch()</code> requests to NimbusCart's actual backend server, running locally on your machine. Before diving into testing missions, confirm the server is running with a simple health check.</p>`,
    tip:"Make a habit of hitting a health check or simple GET endpoint first whenever you connect to a new environment — it confirms the server is even reachable before you dive into real testing.",
    mistake:"Assuming a failed request means the API itself is broken, without first checking whether the server is even running.",
    example:"NimbusCart exposes GET /api/health specifically so testers and monitoring tools can quickly confirm the server is alive.",
    activity:{ type:"postman", instructions:"Send a real GET request to the health check endpoint and confirm the server responds correctly.",
      method:"GET", presetUrl:"http://localhost:3000/api/health", presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Response body includes status: \"ok\"", check:(r)=> !!(r.json && r.json.status==="ok")}
      ]},
    quiz:[
      {q:"A health check returns 200, but the product list fails. What does that tell you?", opts:["The health check is wrong and has to be removed from the API","The server is running, but the fault is behind it","The product list is cached in the browser that you are using","Nothing, because both answers come from the same endpoint"], correct:1, exp:"A health check only shows that the process answers. The database or the endpoint's own code can still be broken."},
      {q:"Why check a health endpoint first in a new environment?", opts:["It clears old test data before the first real request","It shows the server is reachable at all","Health checks replace all other testing","It's required by HTTP"], correct:1, exp:"Confirming basic reachability first saves time debugging the wrong problem."},
      {q:"GET /api/health exists specifically to...", opts:["Delete test data","Confirm quickly that the server is alive","List every endpoint together with its average response time","Change product prices"], correct:1, exp:"Health checks are a standard, lightweight reachability confirmation."}
    ]
  },
  {
    id:"c14", num:14, title:"Mission — Test the Login API", eyebrow:"Sector: Live Missions",
    badge:"Login Verifier",
    story:"The Handler: <b>\u201cYour first real mission. Prove the Login API actually works.\u201d</b>",
    objectives:["Send a real login request","Verify a successful response returns a usable token","Save the token as a variable for later requests"],
    explainHTML:`
      <p>A correct login response should return 200, along with a token the client can use for future authenticated requests. This module's simulator can save that token as a variable (like Postman's own variables) for reuse in later missions.</p>`,
    tip:"Save extracted values like tokens as variables immediately after a successful login — manually copy-pasting tokens between requests is slow and error-prone in real testing too.",
    mistake:"Hardcoding a token directly into every later request instead of reusing a saved variable — a fresh login later breaks every hardcoded copy.",
    example:"After a successful POST /api/auth/login, this simulator automatically saves the returned token as {{token}} for use in later requests.",
    activity:{ type:"postman", instructions:"Send a real login request for the seeded shopper account and confirm it returns a usable token.",
      method:"POST", presetUrl:"http://localhost:3000/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{
  "email": "shopper@nimbuscart.com",
  "password": "Shopper!123"
}`,
      saveVars:[{from:"body.token", as:"token"}],
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Response includes a token", check:(r)=> !!(r.json && r.json.token)},
        {label:"Response includes the user's email", check:(r)=> !!(r.json && r.json.user && r.json.user.email==="shopper@nimbuscart.com")}
      ]},
    quiz:[
      {q:"A successful login response should include...", opts:["The user's role and password, so the client can check them","A token for later requests","The user's password in plain text","A redirect to another site"], correct:1, exp:"The token is what enables subsequent authenticated calls."},
      {q:"Why save a token as a reusable variable instead of hardcoding it?", opts:["A variable keeps the token valid for longer than the server allows","One update reaches every request that uses it","Hardcoding is always faster and safer","Variables are not supported in real testing"], correct:1, exp:"Variables stay current; hardcoded copies go stale after the next login."},
      {q:"What should this simulator do with the extracted token after a successful login?", opts:["Discard it immediately","Save it as a variable, like {{token}}, for reuse in later requests","Display it in plain text on the login page","Nothing — tokens aren't reusable"], correct:1, exp:"Saving it as a variable enables the request-chaining used in later missions."}
    ]
  },
  {
    id:"c15", num:15, title:"Mission — Verify JWT Authentication", eyebrow:"Sector: Live Missions",
    badge:"Auth Verifier",
    story:"The Handler: <b>\u201cUse the token you just earned. Prove authentication actually protects the profile endpoint.\u201d</b>",
    objectives:["Send an authenticated request using a saved token variable","Confirm a protected endpoint returns the correct user data","Understand what happens when the token is missing or invalid"],
    explainHTML:`
      <p><code>GET /api/auth/profile</code> requires a valid <code>Authorization: Bearer &lt;token&gt;</code> header. Using the <code>{{token}}</code> variable saved from your last successful login, this request should return your own profile data.</p>`,
    tip:"Try this same request with the Authorization header removed entirely — a good tester always verifies the failure case, not just the success case.",
    mistake:"Only ever testing authenticated endpoints while logged in, and never confirming they correctly reject requests with no or bad credentials.",
    example:"Removing the Authorization header from this exact request should flip the result from 200 to 401 — if it doesn't, that's a real security bug worth reporting immediately.",
    activity:{ type:"postman", instructions:"Send an authenticated request to the profile endpoint using your saved {{token}} variable. (Complete the Login mission first if you haven't yet.)",
      method:"GET", presetUrl:"http://localhost:3000/api/auth/profile",
      presetHeaders:[{key:"Authorization", value:"Bearer {{token}}"}], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Response includes an email field", check:(r)=> !!(r.json && r.json.email)}
      ]},
    quiz:[
      {q:"GET /api/auth/profile requires...", opts:["The user's email and password in the request body","A valid Bearer token in the header","A request body","A query parameter only"], correct:1, exp:"This is a protected endpoint requiring a valid token."},
      {q:"Why deliberately test this request with the Authorization header removed?", opts:["To find out if the token was saved correctly by the login request","To verify that access is really refused","It's required to get a 200","It makes the request faster"], correct:1, exp:"Confirming the endpoint correctly rejects missing credentials is essential negative testing."},
      {q:"If removing the Authorization header did NOT change the result from 200 to 401, that would be...", opts:["Normal and expected","A serious, reportable security bug","A caching issue only","Impossible to happen"], correct:1, exp:"An endpoint that ignores missing auth is a real security defect."}
    ]
  },
  {
    id:"c16", num:16, title:"Mission — Test Product Search", eyebrow:"Sector: Live Missions",
    badge:"Search Verifier",
    story:"The Handler: <b>\u201cProducts power the whole storefront. Prove pagination, filtering, and sorting all actually work.\u201d</b>",
    objectives:["Test an endpoint supporting pagination, filtering, and sorting together","Verify the pagination metadata is accurate","Confirm the returned data respects the requested limit"],
    explainHTML:`
      <p><code>GET /api/products</code> accepts <code>page</code>, <code>limit</code>, <code>category</code>, <code>search</code>, <code>sortBy</code>, and <code>order</code> as query parameters — all at once. A thorough test confirms both that the right data comes back AND that the pagination metadata (page, total, totalPages) is accurate.</p>`,
    tip:"Always request a small limit (like 2 or 3) when testing pagination — it's much easier to manually verify a tiny page of results than a huge one.",
    mistake:"Testing pagination by only checking that SOME data came back, without actually verifying the returned count matches the requested limit.",
    example:"Requesting limit=3 and receiving 5 items back would be a real, reportable pagination bug — even though the endpoint technically 'worked.'",
    activity:{ type:"postman", instructions:"Send a real request testing pagination and sorting together, then verify both the data and the pagination metadata.",
      method:"GET", presetUrl:"http://localhost:3000/api/products?page=1&limit=3&sortBy=price&order=asc",
      presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Returned no more than the requested limit (3) items", check:(r)=> !!(r.json && Array.isArray(r.json.data) && r.json.data.length<=3)},
        {label:"Pagination metadata is present with a numeric total", check:(r)=> !!(r.json && r.json.pagination && typeof r.json.pagination.total === "number")}
      ]},
    quiz:[
      {q:"A thorough pagination test should verify...", opts:["Only that some data came back","The number of items matches the requested limit","Only the response time","Every page returns the same items when you ask for it again"], correct:1, exp:"Real pagination bugs often hide in count mismatches, not just missing data."},
      {q:"Why use a small limit like 2 or 3 when testing pagination?", opts:["Small limits are required by the API","It's much easier to manually verify a tiny page of results","Large limits always fail","It's faster for the server only"], correct:1, exp:"Small pages make manual verification of correctness realistic."},
      {q:"Receiving 5 items when limit=3 was requested is...", opts:["Perfectly fine","A real, reportable pagination bug","Impossible to happen","Only a display issue"], correct:1, exp:"The API failing to respect its own documented limit is a genuine defect."}
    ]
  },
  {
    id:"c17", num:17, title:"Mission — Test Error Handling", eyebrow:"Sector: Live Missions",
    badge:"Negative Tester",
    story:"The Handler: <b>\u201cA professional API fails gracefully. Prove NimbusCart's does too.\u201d</b>",
    objectives:["Deliberately request a resource that doesn't exist","Verify the correct 404 status and a clear error message","Recognize this as essential negative testing, not a mistake"],
    explainHTML:`
      <p><strong>Negative testing</strong> means deliberately sending invalid input or requesting something that shouldn't exist, specifically to confirm the API fails correctly and clearly — rather than crashing or returning misleading data.</p>`,
    tip:"A good error response always includes enough detail for the caller to understand what went wrong — a bare 404 with no message forces the client to guess.",
    mistake:"Only ever testing endpoints with valid, expected input — skipping negative testing means broken error handling ships straight to production.",
    example:"Requesting a product ID that was never created (like 999999) should return a clean 404 Not Found with a clear message, not a 500 server crash.",
    activity:{ type:"postman", instructions:"Deliberately request a product that doesn't exist, and confirm the API fails gracefully.",
      method:"GET", presetUrl:"http://localhost:3000/api/products/999999", presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 404, not a 500 crash", check:(r)=> r.status===404},
        {label:"Response includes a clear error message", check:(r)=> !!(r.json && r.json.message)}
      ]},
    quiz:[
      {q:"Negative testing means...", opts:["Only testing valid, expected input","Sending invalid input on purpose","Refusing to test an API at all","Testing only the features that customers complained about"], correct:1, exp:"Negative testing deliberately probes failure paths, not just the happy path."},
      {q:"Requesting a nonexistent product ID should correctly return...", opts:["200 OK with empty data","A clean 404 Not Found with a clear message","500 Internal Server Error","No response at all"], correct:1, exp:"A well-built API handles this gracefully with a clear 404, not a crash."},
      {q:"Skipping negative testing risks...", opts:["Slower responses for the requests that are valid","Broken error handling in production","Faster development only","Better test coverage"], correct:1, exp:"Untested failure paths are exactly where real production bugs hide."}
    ]
  },
  {
    id:"c18", num:18, title:"Mission — Add to Cart", eyebrow:"Sector: Live Missions",
    badge:"Cart Verifier",
    story:"The Handler: <b>\u201cTime to actually shop. Prove the Cart API accepts a real item correctly.\u201d</b>",
    objectives:["Send an authenticated POST request with a JSON body","Verify the created cart item in the response","Prepare your cart for the Final Boss checkout mission"],
    explainHTML:`
      <p><code>POST /api/cart</code> requires both a valid token and a JSON body with <code>productId</code> and <code>quantity</code>. A correct response returns <strong>201 Created</strong> along with the new cart item's id.</p>`,
    tip:"After creating something with POST, immediately fetching it back (like GET /api/cart) is a great habit — it confirms the data was actually persisted, not just accepted.",
    mistake:"Assuming a 201 Created response alone proves the data was saved correctly — a truly thorough test also fetches it back to confirm.",
    example:"After adding product #1 to your cart here, the Final Boss mission will pick up right where you left off, using this same cart.",
    activity:{ type:"postman", instructions:"Send an authenticated request to add a real item to your cart. (Complete the Login mission first if you haven't yet, so {{token}} is set.)",
      method:"POST", presetUrl:"http://localhost:3000/api/cart",
      presetHeaders:[{key:"Content-Type", value:"application/json"},{key:"Authorization", value:"Bearer {{token}}"}],
      presetBody:`{
  "productId": 1,
  "quantity": 2
}`,
      assertions:[
        {label:"Status code is 201", check:(r)=> r.status===201},
        {label:"Response includes the new cart item's id", check:(r)=> !!(r.json && r.json.id)}
      ]},
    quiz:[
      {q:"A successful POST /api/cart response should return...", opts:["200 OK with no body","201 Created, with the new item's id","200 OK, with every product in the catalogue","No status code"], correct:1, exp:"201 Created is the standard response for a successfully created resource."},
      {q:"Why fetch a resource back after creating it with POST?", opts:["It's unnecessary — 201 alone proves it worked","To confirm the data was actually persisted, not just accepted","Fetching after POST always fails","It replaces the need for a request body"], correct:1, exp:"A round-trip confirmation is a more thorough test than trusting the creation response alone."},
      {q:"POST /api/cart requires which two fields in the body?", opts:["username and password","productId and quantity","title and price","email and token"], correct:1, exp:"These are the documented required fields for adding a cart item."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"postman", label:"Stage 1 — Authenticate as Admin",
    intro:"Log in as the NimbusCart admin account to begin your full testing project.",
    cfg:{ method:"POST", presetUrl:"http://localhost:3000/api/auth/login",
      presetHeaders:[{key:"Content-Type", value:"application/json"}],
      presetBody:`{
  "email": "layla@nimbuscart.com",
  "password": "QaOps!2026"
}`,
      saveVars:[{from:"body.token", as:"token"}],
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Response includes a token", check:(r)=> !!(r.json && r.json.token)},
        {label:"Logged-in role is admin", check:(r)=> !!(r.json && r.json.user && r.json.user.role==="admin")}
      ]}},
  { key:"postman", label:"Stage 2 — Verify Category Filtering",
    intro:"Browse products filtered to the Electronics category, and confirm the filter actually works.",
    cfg:{ method:"GET", presetUrl:"http://localhost:3000/api/products?category=Electronics&limit=20",
      presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Every returned product is actually in the Electronics category", check:(r)=> !!(r.json && Array.isArray(r.json.data) && r.json.data.length>0 && r.json.data.every(p=>p.category==="Electronics"))}
      ]}},
  { key:"postman", label:"Stage 3 — Create a Product (Admin Only)",
    intro:"Create a new test product using your admin token.",
    cfg:{ method:"POST", presetUrl:"http://localhost:3000/api/products",
      presetHeaders:[{key:"Content-Type", value:"application/json"},{key:"Authorization", value:"Bearer {{token}}"}],
      presetBody:`{
  "title": "QA Test Widget",
  "description": "Created during the Final Boss testing project.",
  "price": 9.99,
  "stock": 5,
  "categoryId": 1
}`,
      saveVars:[{from:"body.id", as:"newProductId"}],
      assertions:[
        {label:"Status code is 201", check:(r)=> r.status===201},
        {label:"Response includes the new product's id", check:(r)=> !!(r.json && r.json.id)}
      ]}},
  { key:"postman", label:"Stage 4 — Verify the Product Was Persisted",
    intro:"Fetch the product you just created back, to confirm it was actually saved.",
    cfg:{ method:"GET", presetUrl:"http://localhost:3000/api/products/{{newProductId}}",
      presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Title matches what you created", check:(r)=> !!(r.json && r.json.title==="QA Test Widget")}
      ]}},
  { key:"postman", label:"Stage 5 — Negative Test: Exceed Available Stock",
    intro:"Attempt to add far more of this product to the cart than is actually in stock, and confirm the API rejects it correctly.",
    cfg:{ method:"POST", presetUrl:"http://localhost:3000/api/cart",
      presetHeaders:[{key:"Content-Type", value:"application/json"},{key:"Authorization", value:"Bearer {{token}}"}],
      presetBody:`{
  "productId": "{{newProductId}}",
  "quantity": 99999
}`,
      assertions:[
        {label:"Status code is 422 Validation Error", check:(r)=> r.status===422},
        {label:"Response includes a clear message", check:(r)=> !!(r.json && r.json.message)}
      ]}},
  { key:"postman", label:"Stage 6 — Clean Up: Delete the Test Product",
    intro:"Delete the test product you created, as any responsible tester would.",
    cfg:{ method:"DELETE", presetUrl:"http://localhost:3000/api/products/{{newProductId}}",
      presetHeaders:[{key:"Authorization", value:"Bearer {{token}}"}], presetBody:"",
      assertions:[
        {label:"Status code is 204 No Content", check:(r)=> r.status===204}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Document Your Findings",
    intro:"Write up a professional finding from your stock-validation test for the final report.",
    cfg:{
      scenario:"You tested adding 99,999 units of a product to the cart — far beyond its available stock — via POST /api/cart.",
      fields:[
        {key:"title", label:"Finding Title",
          options:[
            {text:"Cart bug", tier:"weak", feedback:"Too vague — doesn't say what was actually tested or found."},
            {text:"Cart stock validation test", tier:"ok", feedback:"Better, but still not specific about the actual result."},
            {text:"Cart correctly rejects quantities exceeding available stock with 422", tier:"best", feedback:"Specific and immediately clear about what was verified."}
          ]},
        {key:"steps", label:"Steps",
          options:[
            {text:"Add too many", tier:"weak", feedback:"No numbered steps — not reproducible."},
            {text:"POST to cart with a huge quantity", tier:"ok", feedback:"Missing the exact endpoint, auth requirement, and quantity used."},
            {text:"1) Authenticate as a valid user 2) POST /api/cart with a quantity far exceeding the product's stock 3) Observe the response", tier:"best", feedback:"Precise, numbered, and fully reproducible."}
          ]},
        {key:"expected", label:"Expected Result",
          options:[
            {text:"Should fail", tier:"weak", feedback:"Not specific about the exact expected status or message."},
            {text:"Should return an error", tier:"ok", feedback:"Better, but not specific about which status code or message."},
            {text:"API should reject the request with 422 Validation Error and a clear message identifying the stock issue", tier:"best", feedback:"Specific and measurable."}
          ]},
        {key:"actual", label:"Actual Result",
          options:[
            {text:"It failed", tier:"weak", feedback:"Describes nothing observable."},
            {text:"Got a 422 error", tier:"ok", feedback:"Better, but missing the specific message content that was observed."},
            {text:"API returned 422 Validation Error with a message stating the exact number of units in stock", tier:"best", feedback:"Precise and fully observed."}
          ]}
      ]
    }}
];

return {
  lead: "Your seventh assignment as a QA OPS recruit. Learn to test REST APIs professionally, using a real Postman-style simulator against a real running backend.",
  brief: "by the end of this module you'll understand REST, HTTP, JSON, authentication, and API documentation — and you'll have sent real authenticated requests, verified real JSON responses, and tested real error handling against a live server.",
  outcomes: ["18 hands-on chapters, including a real Postman-style request simulator","Live missions that authenticate, browse products, and shop against a real backend","A realistic Final Boss project: full CRUD, negative testing, and a test report — all against real endpoints"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart API — Full Testing Project", stages: BOSS_STAGES,
    debrief: "You authenticated as admin, verified real filtering behavior, executed a full create-verify-delete CRUD cycle, ran a genuine negative test, and documented your findings — all against a real, running API. This is professional API testing." }
};
});
