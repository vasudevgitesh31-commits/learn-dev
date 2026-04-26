import type { DictionaryEntry } from "@/types";

export const dictionary: DictionaryEntry[] = [
  // A
  { term: "API", definition: "Application Programming Interface. A set of rules that allows programs to talk to each other. REST, GraphQL, and gRPC are different API styles.", category: "Architecture", example: "The weather app calls a weather API to get forecast data." },
  { term: "Abstraction", definition: "Hiding complex implementation details behind a simpler interface. You use a car without knowing how the engine works.", category: "Concepts" },
  { term: "Algorithm", definition: "A step-by-step procedure for solving a problem or accomplishing a task. Measured by time complexity (speed) and space complexity (memory).", category: "CS Fundamentals" },
  { term: "Async/Await", definition: "JavaScript syntax for working with Promises in a synchronous-looking style. `async` marks a function as asynchronous; `await` pauses execution until a Promise resolves.", category: "JavaScript" },
  { term: "Authentication", definition: "Proving WHO you are. Done via password, OAuth, biometrics, or magic links.", category: "Security" },
  { term: "Authorization", definition: "Proving WHAT you're allowed to do after you've authenticated. Role-based access control (RBAC) is a common pattern.", category: "Security" },

  // B
  { term: "Big O Notation", definition: "A way to describe the worst-case time or space complexity of an algorithm as input size grows. O(1) is constant, O(n) is linear, O(n²) is quadratic.", category: "CS Fundamentals", example: "Binary search is O(log n) — far better than linear search O(n) for large datasets." },
  { term: "Binary Tree", definition: "A tree data structure where each node has at most 2 children (left and right). Binary Search Trees (BST) keep left < root < right.", category: "Data Structures" },
  { term: "Boilerplate", definition: "Repetitive code required to set up infrastructure that doesn't contribute to business logic.", category: "Concepts" },

  // C
  { term: "Cache", definition: "Temporarily storing data so future requests for that data are served faster. Redis is a popular in-memory cache.", category: "Architecture" },
  { term: "CI/CD", definition: "Continuous Integration / Continuous Deployment. Automated pipelines that run tests and deploy code on every merge.", category: "DevOps" },
  { term: "Closure", definition: "A function that retains access to its outer scope's variables even after the outer function has returned.", category: "JavaScript", example: "Counter factories use closures to maintain private state." },
  { term: "CORS", definition: "Cross-Origin Resource Sharing. A browser security mechanism that restricts web pages from making requests to a different domain than the one that served the page.", category: "Web" },
  { term: "CRUD", definition: "Create, Read, Update, Delete — the four basic operations for persistent storage.", category: "Architecture" },
  { term: "CSR", definition: "Client-Side Rendering. The browser downloads JS and renders the page on the client. Fast subsequent navigations but slow initial load.", category: "Web" },
  { term: "CSS Grid", definition: "A two-dimensional CSS layout system for rows and columns simultaneously. Best for page-level layouts.", category: "CSS" },

  // D
  { term: "Data Structure", definition: "A way of organizing and storing data to enable efficient access and modification. Arrays, linked lists, trees, hash maps are common examples.", category: "CS Fundamentals" },
  { term: "Debounce", definition: "Delaying a function call until after a set time has passed since the last invocation. Used for search inputs to avoid firing on every keystroke.", category: "JavaScript" },
  { term: "Dependency Injection", definition: "A design pattern where a class receives its dependencies from outside rather than creating them internally. Makes code testable.", category: "Patterns" },
  { term: "Docker", definition: "A platform for packaging applications into containers — isolated environments that run consistently anywhere.", category: "DevOps" },

  // E
  { term: "Encapsulation", definition: "Bundling data and the methods that operate on it, and restricting direct access to implementation details.", category: "OOP" },
  { term: "Environment Variable", definition: "A value set outside the application code, used for configuration that differs between environments (dev, staging, prod). Never hardcode secrets.", category: "DevOps" },
  { term: "Event Loop", definition: "JavaScript's concurrency model. A single-threaded loop that processes the call stack and picks up callbacks from the event queue when the stack is empty.", category: "JavaScript" },

  // F
  { term: "Flexbox", definition: "A one-dimensional CSS layout model for distributing space along a row or column. Best for component-level layouts.", category: "CSS" },
  { term: "Functional Programming", definition: "A programming paradigm that treats computation as evaluation of mathematical functions. Avoids shared state and mutable data.", category: "Concepts" },

  // G
  { term: "Git", definition: "A distributed version control system. Tracks changes to code, enables collaboration, and allows reverting to previous states.", category: "Tools" },
  { term: "GraphQL", definition: "A query language for APIs where clients specify exactly what data they need. Reduces over-fetching compared to REST.", category: "Architecture" },

  // H
  { term: "Hash Map", definition: "A data structure that maps keys to values using a hash function for O(1) average lookup. Called Object or Map in JavaScript.", category: "Data Structures" },
  { term: "HTTP", definition: "HyperText Transfer Protocol. The foundation of data communication on the web. Methods: GET, POST, PUT, PATCH, DELETE.", category: "Web" },
  { term: "Hoisting", definition: "JavaScript's behavior of moving declarations to the top of the scope before execution. `var` is hoisted; `let` and `const` are in the temporal dead zone.", category: "JavaScript" },

  // I
  { term: "Idempotency", definition: "An operation is idempotent if calling it multiple times has the same effect as calling it once. GET and PUT should be idempotent; POST typically isn't.", category: "Architecture" },
  { term: "Inheritance", definition: "A mechanism where a class inherits properties and methods from a parent class. One of the four pillars of OOP.", category: "OOP" },
  { term: "Immutability", definition: "Data that cannot be changed after creation. New values are created instead of modifying existing ones. Foundation of functional programming.", category: "Concepts" },

  // J
  { term: "JWT", definition: "JSON Web Token. A compact, self-contained way to transmit information as a JSON object, digitally signed. Used for stateless authentication.", category: "Security" },
  { term: "JSON", definition: "JavaScript Object Notation. A lightweight data interchange format. Human-readable, language-agnostic.", category: "Web" },

  // L
  { term: "Latency", definition: "The time delay between a request being sent and the response being received. Measured in milliseconds. Lower is better.", category: "Performance" },
  { term: "Linked List", definition: "A linear data structure where elements (nodes) are linked via pointers. O(1) insertion/deletion; O(n) lookup. No random access.", category: "Data Structures" },
  { term: "Load Balancer", definition: "Distributes incoming network traffic across multiple servers to ensure no single server is overwhelmed.", category: "Architecture" },

  // M
  { term: "Memoization", definition: "Caching the results of expensive function calls and returning the cached result when the same inputs are used again.", category: "Performance" },
  { term: "Microservices", definition: "An architectural style where an application is built as small, independently deployable services that communicate via APIs.", category: "Architecture" },
  { term: "Middleware", definition: "Software that sits between requests and responses in a server pipeline. Used for logging, auth, parsing, validation.", category: "Architecture" },
  { term: "Monolith", definition: "A single-tiered application where all components are interconnected. Simpler to develop initially; harder to scale independently.", category: "Architecture" },
  { term: "Mutation", definition: "Directly changing data in place. Contrast with immutability. React's state should never be mutated directly.", category: "Concepts" },

  // N
  { term: "npm", definition: "Node Package Manager. The default package manager for Node.js. Manages project dependencies declared in package.json.", category: "Tools" },
  { term: "Null vs Undefined", definition: "In JavaScript: `undefined` means a variable has been declared but not assigned a value. `null` is an intentional absence of value — explicitly set.", category: "JavaScript" },

  // O
  { term: "OOP", definition: "Object-Oriented Programming. A paradigm organizing code into objects with properties (data) and methods (behavior). Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction.", category: "Concepts" },
  { term: "ORM", definition: "Object-Relational Mapper. A library that maps database tables to code objects. Prisma and Drizzle are popular choices for Node.js.", category: "Database" },

  // P
  { term: "Polymorphism", definition: "The ability of different objects to respond to the same interface in different ways. Method overriding is runtime polymorphism.", category: "OOP" },
  { term: "Promise", definition: "A JavaScript object representing the eventual completion (or failure) of an asynchronous operation.", category: "JavaScript" },
  { term: "Prototype", definition: "JavaScript's inheritance mechanism. Every object has a prototype chain from which it inherits properties.", category: "JavaScript" },

  // Q
  { term: "Queue", definition: "A FIFO (First In, First Out) data structure. Like a line at a store — first to arrive is first to be served.", category: "Data Structures" },

  // R
  { term: "Race Condition", definition: "A bug where the outcome depends on the timing of uncontrollable events. Common in concurrent/async code.", category: "CS Fundamentals" },
  { term: "Recursion", definition: "A function that calls itself with a smaller version of the problem until it reaches a base case.", category: "CS Fundamentals" },
  { term: "Redis", definition: "An in-memory data structure store used as a cache, message broker, and database. Sub-millisecond latency.", category: "Database" },
  { term: "REST", definition: "Representational State Transfer. An architectural style for APIs using HTTP methods. Stateless: each request contains all needed information.", category: "Architecture" },
  { term: "RLS", definition: "Row Level Security. A PostgreSQL feature where policies control which rows a user can see or modify. Enforced at the database level.", category: "Database" },

  // S
  { term: "SQL", definition: "Structured Query Language. The standard language for relational databases. SELECT, INSERT, UPDATE, DELETE are the core statements.", category: "Database" },
  { term: "SSR", definition: "Server-Side Rendering. The server generates full HTML on each request. Better SEO and initial load than CSR.", category: "Web" },
  { term: "Stack", definition: "A LIFO (Last In, First Out) data structure. Like a stack of plates — last placed is first taken.", category: "Data Structures" },
  { term: "State", definition: "Data that changes over time in an application. In React, state triggers re-renders when updated via setState or hooks.", category: "Concepts" },

  // T
  { term: "TCP/IP", definition: "The foundational communication protocols of the internet. TCP ensures reliable data delivery; IP handles addressing and routing.", category: "Networking" },
  { term: "Throttle", definition: "Limiting how often a function can be called. Unlike debounce, throttle ensures the function fires at regular intervals, not just at the end.", category: "JavaScript" },
  { term: "Time Complexity", definition: "How the runtime of an algorithm scales with input size. Expressed in Big O notation.", category: "CS Fundamentals" },
  { term: "TypeScript", definition: "A superset of JavaScript that adds static type checking. Catches errors at compile time instead of runtime.", category: "JavaScript" },

  // V
  { term: "Virtual DOM", definition: "React's in-memory representation of the real DOM. React diffs the virtual DOM and only updates the changed parts in the real DOM.", category: "React" },

  // W
  { term: "Webhook", definition: "A way for an app to notify another app when something happens. The receiver provides a URL that gets called with event data.", category: "Architecture" },
  { term: "WebSocket", definition: "A protocol providing full-duplex communication channels over a single TCP connection. Used for real-time features like chat and live updates.", category: "Web" },
];

export const categories = [...new Set(dictionary.map((e) => e.category))].sort();
