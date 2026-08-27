/**
 * Course Seed Data — 50 courses across 5 domains
 * Domains: Web Dev, ML/AI, Mobile Dev, Cloud/DevOps, Data Engineering
 *
 * Descriptions are genuine 2-4 sentence paragraphs so TF-IDF can find
 * meaningful semantic similarity from learner goal text.
 *
 * prerequisiteIds reference the _id field set here as a stable string key,
 * resolved to Mongo ObjectIds during seeding.
 */

const courses = [
  // ─────────────────────────────────────────────
  // DOMAIN: Web Development (WD)
  // ─────────────────────────────────────────────
  {
    key: "wd-01",
    name: "HTML & CSS Fundamentals",
    description:
      "Learn the building blocks of the web by mastering HTML document structure, semantic elements, and modern CSS layout techniques including Flexbox and Grid. You will build fully responsive, accessible web pages from scratch and understand how browsers parse and render markup. This course establishes the visual foundation every frontend developer needs before moving to JavaScript.",
    skillTags: ["HTML", "CSS", "Flexbox", "Grid", "Responsive Design"],
    level: "beginner",
    prerequisiteIds: [],
    estHours: 20,
  },
  {
    key: "wd-02",
    name: "JavaScript Essentials",
    description:
      "Master core JavaScript concepts including variables, functions, closures, the event loop, Promises, and ES6+ syntax such as destructuring, spread/rest, and arrow functions. You will manipulate the DOM, handle user events, and fetch data from REST APIs using the Fetch API. By the end, you can build interactive client-side applications without any framework.",
    skillTags: ["JavaScript", "ES6+", "DOM", "Async/Await", "REST APIs"],
    level: "beginner",
    prerequisiteIds: ["wd-01"],
    estHours: 30,
  },
  {
    key: "wd-03",
    name: "React.js — Building Modern UIs",
    description:
      "React is the industry-leading library for building declarative, component-based user interfaces. This course covers JSX, props, state, hooks (useState, useEffect, useContext), and the virtual DOM reconciliation model. You will create a multi-page single-page application using React Router and manage global state with Context API.",
    skillTags: ["React", "JSX", "Hooks", "Component Design", "SPA"],
    level: "intermediate",
    prerequisiteIds: ["wd-02"],
    estHours: 40,
  },
  {
    key: "wd-04",
    name: "Node.js & Express — Server-Side JavaScript",
    description:
      "Build scalable REST APIs with Node.js and Express, understanding the event-driven non-blocking I/O model that makes Node performant under high concurrency. Topics include middleware pipelines, route handling, error management, and connecting to databases. You will also learn authentication patterns including JWT-based stateless sessions.",
    skillTags: ["Node.js", "Express", "REST API", "JWT", "Middleware"],
    level: "intermediate",
    prerequisiteIds: ["wd-02"],
    estHours: 35,
  },
  {
    key: "wd-05",
    name: "MongoDB for Developers",
    description:
      "MongoDB is a document-oriented NoSQL database that stores data as flexible JSON-like BSON documents, making it a natural fit for JavaScript applications. This course covers CRUD operations, schema design, indexing strategies, aggregation pipelines, and how to use Mongoose for data modeling in Node.js applications. You will learn when to embed vs. reference documents for optimal query performance.",
    skillTags: ["MongoDB", "NoSQL", "Mongoose", "Aggregation", "Schema Design"],
    level: "intermediate",
    prerequisiteIds: ["wd-04"],
    estHours: 25,
  },
  {
    key: "wd-06",
    name: "Full-Stack MERN Development",
    description:
      "Combine MongoDB, Express, React, and Node.js into a cohesive full-stack application. You will architect a production-grade app with user authentication, protected routes, file uploads, and real-time updates using Socket.io. The course covers deployment to a cloud platform and environment configuration for staging vs. production.",
    skillTags: ["MERN", "Full-Stack", "Socket.io", "Authentication", "Deployment"],
    level: "advanced",
    prerequisiteIds: ["wd-03", "wd-05"],
    estHours: 50,
  },
  {
    key: "wd-07",
    name: "TypeScript for JavaScript Developers",
    description:
      "TypeScript adds static typing to JavaScript, catching entire classes of runtime bugs at compile time and enabling powerful IDE tooling. This course covers type annotations, interfaces, generics, decorators, and how to configure the TypeScript compiler for different target environments. You will refactor existing JavaScript projects to TypeScript and integrate it with React and Node.",
    skillTags: ["TypeScript", "Static Typing", "Generics", "Interfaces", "OOP"],
    level: "intermediate",
    prerequisiteIds: ["wd-02"],
    estHours: 20,
  },
  {
    key: "wd-08",
    name: "Next.js — React for Production",
    description:
      "Next.js extends React with server-side rendering, static site generation, and file-based routing, dramatically improving SEO and initial page load performance. You will learn the App Router, React Server Components, data fetching patterns (SSR, SSG, ISR), API routes, and image optimization. The course culminates in deploying a full-stack Next.js application to Vercel.",
    skillTags: ["Next.js", "SSR", "SSG", "React Server Components", "Vercel"],
    level: "advanced",
    prerequisiteIds: ["wd-03", "wd-07"],
    estHours: 45,
  },
  {
    key: "wd-09",
    name: "GraphQL API Design",
    description:
      "GraphQL replaces REST by letting clients request exactly the data they need in a single query, eliminating over-fetching and under-fetching problems. This course covers schema definition language, resolvers, mutations, subscriptions, and how to build a GraphQL server with Apollo Server. You will also learn client-side data management with Apollo Client in a React application.",
    skillTags: ["GraphQL", "Apollo", "API Design", "Schema", "Subscriptions"],
    level: "advanced",
    prerequisiteIds: ["wd-04", "wd-03"],
    estHours: 30,
  },
  {
    key: "wd-10",
    name: "Web Performance Optimization",
    description:
      "Fast websites rank better in search engines and retain users significantly longer — this course teaches you to measure and improve Core Web Vitals (LCP, CLS, FID) using Lighthouse, WebPageTest, and browser DevTools. Topics include code splitting, lazy loading, resource hints (preload/prefetch), caching strategies, and critical rendering path optimization. You will apply these techniques to a real React and Next.js application.",
    skillTags: ["Performance", "Core Web Vitals", "Lighthouse", "Caching", "Bundling"],
    level: "advanced",
    prerequisiteIds: ["wd-08"],
    estHours: 20,
  },

  // ─────────────────────────────────────────────
  // DOMAIN: Machine Learning / AI (ML)
  // ─────────────────────────────────────────────
  {
    key: "ml-01",
    name: "Python for Data Science",
    description:
      "Python is the dominant language for data science and machine learning due to its readable syntax and rich ecosystem. This course covers core Python programming, NumPy for numerical computation, Pandas for data manipulation, and Matplotlib/Seaborn for visualization. You will work through end-to-end data analysis workflows on real-world datasets.",
    skillTags: ["Python", "NumPy", "Pandas", "Matplotlib", "Data Analysis"],
    level: "beginner",
    prerequisiteIds: [],
    estHours: 30,
  },
  {
    key: "ml-02",
    name: "Statistics & Probability for ML",
    description:
      "A solid statistical foundation is essential for understanding why machine learning algorithms work and when they fail. This course covers descriptive statistics, probability distributions, hypothesis testing, Bayesian inference, and key concepts like variance, bias, and the central limit theorem. Practical exercises use Python and SciPy to apply statistical thinking to real data problems.",
    skillTags: ["Statistics", "Probability", "Hypothesis Testing", "Bayesian", "SciPy"],
    level: "beginner",
    prerequisiteIds: ["ml-01"],
    estHours: 25,
  },
  {
    key: "ml-03",
    name: "Machine Learning Fundamentals",
    description:
      "Understand the core supervised and unsupervised learning algorithms that power modern ML systems: linear and logistic regression, decision trees, random forests, SVMs, k-means clustering, and PCA. You will implement these algorithms from scratch in Python, then apply them using scikit-learn on benchmark datasets. The course emphasizes model evaluation, cross-validation, and avoiding common pitfalls like data leakage.",
    skillTags: ["scikit-learn", "Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Feature Engineering"],
    level: "intermediate",
    prerequisiteIds: ["ml-01", "ml-02"],
    estHours: 45,
  },
  {
    key: "ml-04",
    name: "Deep Learning with TensorFlow",
    description:
      "Deep learning has transformed computer vision, NLP, and speech recognition by learning hierarchical feature representations directly from raw data. This course covers neural network fundamentals, backpropagation, convolutional neural networks (CNNs), recurrent networks (RNNs/LSTMs), and how to build and train models with TensorFlow 2 and Keras. You will work on image classification, sentiment analysis, and time-series prediction projects.",
    skillTags: ["TensorFlow", "Keras", "CNN", "RNN", "Neural Networks"],
    level: "advanced",
    prerequisiteIds: ["ml-03"],
    estHours: 60,
  },
  {
    key: "ml-05",
    name: "Natural Language Processing (NLP)",
    description:
      "NLP enables machines to understand, generate, and reason about human language. This course covers text preprocessing, TF-IDF, word embeddings (Word2Vec, GloVe), sequence models, and modern transformer-based approaches. You will build a sentiment classifier, a named entity recognizer, and a text summarizer using Hugging Face Transformers.",
    skillTags: ["NLP", "Transformers", "Hugging Face", "Word Embeddings", "Text Classification"],
    level: "advanced",
    prerequisiteIds: ["ml-04"],
    estHours: 50,
  },
  {
    key: "ml-06",
    name: "Large Language Models & Prompt Engineering",
    description:
      "Large language models like GPT-4 and LLaMA have redefined what is possible in AI applications. This course teaches you how to effectively prompt LLMs for zero-shot, few-shot, and chain-of-thought reasoning tasks, and how to fine-tune open-source models using LoRA and QLoRA. You will build a retrieval-augmented generation (RAG) pipeline and deploy it as a production API.",
    skillTags: ["LLMs", "Prompt Engineering", "RAG", "Fine-tuning", "LoRA"],
    level: "advanced",
    prerequisiteIds: ["ml-05"],
    estHours: 40,
  },
  {
    key: "ml-07",
    name: "MLOps — Productionizing Machine Learning",
    description:
      "Building a model is only 20% of the work — the other 80% is deploying, monitoring, and maintaining it in production. This course covers ML pipelines, experiment tracking with MLflow, model versioning, feature stores, containerization with Docker, and serving models via REST APIs. You will also learn about data drift detection and how to set up automated retraining workflows.",
    skillTags: ["MLOps", "MLflow", "Docker", "Model Serving", "Monitoring"],
    level: "advanced",
    prerequisiteIds: ["ml-03"],
    estHours: 40,
  },
  {
    key: "ml-08",
    name: "Computer Vision with PyTorch",
    description:
      "Computer vision is one of the most commercially impactful areas of deep learning, powering self-driving cars, medical imaging, and visual search. This course uses PyTorch to implement image classification, object detection (YOLO, Faster R-CNN), semantic segmentation, and transfer learning from pretrained models on ImageNet. You will deploy a vision model as a real-time web application.",
    skillTags: ["PyTorch", "Computer Vision", "Object Detection", "Transfer Learning", "YOLO"],
    level: "advanced",
    prerequisiteIds: ["ml-04"],
    estHours: 55,
  },
  {
    key: "ml-09",
    name: "Reinforcement Learning Fundamentals",
    description:
      "Reinforcement learning teaches agents to make sequential decisions by maximizing cumulative reward through trial and error in an environment. This course covers Markov decision processes, dynamic programming, Q-learning, Deep Q-Networks (DQN), and policy gradient methods including PPO. You will train agents to play Atari games and control simulated robotic arms using OpenAI Gym.",
    skillTags: ["Reinforcement Learning", "Q-Learning", "DQN", "PPO", "OpenAI Gym"],
    level: "advanced",
    prerequisiteIds: ["ml-04"],
    estHours: 50,
  },
  {
    key: "ml-10",
    name: "Data Visualization & Storytelling",
    description:
      "Data without clear visual communication rarely drives decisions. This course teaches you to create compelling, publication-quality visualizations using Matplotlib, Seaborn, and Plotly, and interactive dashboards with Dash. You will learn the principles of visual encoding, color theory, and how to tailor your visualizations to different audiences and business contexts.",
    skillTags: ["Matplotlib", "Seaborn", "Plotly", "Dash", "Data Storytelling"],
    level: "beginner",
    prerequisiteIds: ["ml-01"],
    estHours: 20,
  },

  // ─────────────────────────────────────────────
  // DOMAIN: Mobile Development (MOB)
  // ─────────────────────────────────────────────
  {
    key: "mob-01",
    name: "React Native — Cross-Platform Mobile Apps",
    description:
      "React Native lets you write one JavaScript codebase that compiles to native iOS and Android apps, sharing roughly 90% of code between platforms. This course covers React Native components, navigation with React Navigation, styling with StyleSheet, and accessing device APIs like camera, location, and push notifications. You will publish a finished app to both the App Store and Google Play.",
    skillTags: ["React Native", "iOS", "Android", "Mobile", "Cross-Platform"],
    level: "intermediate",
    prerequisiteIds: ["wd-03"],
    estHours: 50,
  },
  {
    key: "mob-02",
    name: "Flutter & Dart — Beautiful Native Apps",
    description:
      "Flutter uses the Dart language and its own rendering engine to produce pixel-perfect native apps for iOS, Android, web, and desktop from a single codebase. This course introduces Dart syntax, Flutter widget tree architecture, state management with Provider and Riverpod, and animations with the Flutter animation framework. You will build a full-featured e-commerce app as the capstone project.",
    skillTags: ["Flutter", "Dart", "iOS", "Android", "State Management"],
    level: "intermediate",
    prerequisiteIds: [],
    estHours: 55,
  },
  {
    key: "mob-03",
    name: "iOS Development with Swift",
    description:
      "Swift is Apple's modern, safe, and expressive programming language for building native iOS, macOS, and watchOS applications. This course covers Swift language fundamentals, UIKit for interface construction, Auto Layout, the MVC design pattern, networking with URLSession, and persistence with Core Data. You will build and submit a native iPhone app to the App Store.",
    skillTags: ["Swift", "iOS", "UIKit", "Core Data", "Xcode"],
    level: "intermediate",
    prerequisiteIds: [],
    estHours: 60,
  },
  {
    key: "mob-04",
    name: "Android Development with Kotlin",
    description:
      "Kotlin is the modern, preferred language for Android development, replacing Java with more concise and null-safe syntax. This course covers Android architecture components (ViewModel, LiveData, Room), Jetpack Compose for declarative UI, Retrofit for networking, and Hilt for dependency injection. You will build a production-quality Android app following MVVM architecture.",
    skillTags: ["Kotlin", "Android", "Jetpack Compose", "MVVM", "Room"],
    level: "intermediate",
    prerequisiteIds: [],
    estHours: 60,
  },
  {
    key: "mob-05",
    name: "Mobile App Performance & Optimization",
    description:
      "Slow mobile apps get uninstalled — this course teaches profiling and optimization for both React Native and Flutter applications. Topics include reducing JavaScript bridge calls, image optimization, list virtualization (FlatList/ListView), memory leak detection, and bundle size reduction. You will use platform-specific profiling tools (Xcode Instruments, Android Profiler) to diagnose and fix real performance issues.",
    skillTags: ["Performance", "Profiling", "Bundle Size", "Memory Management", "Optimization"],
    level: "advanced",
    prerequisiteIds: ["mob-01"],
    estHours: 25,
  },
  {
    key: "mob-06",
    name: "Backend Integration for Mobile Apps",
    description:
      "Mobile apps need reliable backend integration for authentication, data sync, and real-time updates. This course covers Firebase (Authentication, Firestore, Cloud Functions, FCM push notifications), REST API integration with token refresh, offline-first architecture using SQLite and sync strategies, and deep linking. You will integrate these services into both React Native and Flutter projects.",
    skillTags: ["Firebase", "REST APIs", "Push Notifications", "Offline-First", "Deep Linking"],
    level: "intermediate",
    prerequisiteIds: ["mob-01"],
    estHours: 35,
  },

  // ─────────────────────────────────────────────
  // DOMAIN: Cloud / DevOps (CD)
  // ─────────────────────────────────────────────
  {
    key: "cd-01",
    name: "Linux Fundamentals for Developers",
    description:
      "Every cloud environment and most production servers run Linux — this course gives you confident command-line fluency for real-world DevOps work. You will learn shell scripting with Bash, file permissions, process management, networking tools (curl, netstat, ss), package management, and how to set up and harden a Linux server. This is the essential prerequisite for all cloud and DevOps courses.",
    skillTags: ["Linux", "Bash", "Shell Scripting", "Networking", "Server Admin"],
    level: "beginner",
    prerequisiteIds: [],
    estHours: 25,
  },
  {
    key: "cd-02",
    name: "Docker — Containerization for Developers",
    description:
      "Docker packages applications and their dependencies into portable containers that run identically in development, CI, and production. This course covers Dockerfile authoring, image layering, container networking, volumes, Docker Compose for multi-service applications, and pushing images to Docker Hub or a private registry. You will containerize a full-stack web application and understand how containers differ from virtual machines.",
    skillTags: ["Docker", "Containers", "Docker Compose", "Dockerfile", "DevOps"],
    level: "intermediate",
    prerequisiteIds: ["cd-01"],
    estHours: 20,
  },
  {
    key: "cd-03",
    name: "Kubernetes — Container Orchestration",
    description:
      "Kubernetes is the de-facto standard for running containerized workloads at scale, managing deployment, scaling, self-healing, and rolling updates automatically. This course covers Pods, Services, Deployments, ConfigMaps, Secrets, Ingress, Persistent Volumes, and Helm charts. You will deploy a microservices application on a managed Kubernetes cluster (EKS or GKE) and configure auto-scaling policies.",
    skillTags: ["Kubernetes", "K8s", "Helm", "Microservices", "Container Orchestration"],
    level: "advanced",
    prerequisiteIds: ["cd-02"],
    estHours: 45,
  },
  {
    key: "cd-04",
    name: "AWS Cloud Practitioner",
    description:
      "Amazon Web Services is the world's largest cloud platform, and this course provides a broad understanding of its core services: compute (EC2, Lambda), storage (S3, EBS), databases (RDS, DynamoDB), networking (VPC, Route53), and IAM for access control. You will understand the shared responsibility model, cloud pricing, and architectural best practices from the AWS Well-Architected Framework. This course prepares you for the AWS Cloud Practitioner certification.",
    skillTags: ["AWS", "Cloud Computing", "EC2", "S3", "IAM"],
    level: "beginner",
    prerequisiteIds: [],
    estHours: 20,
  },
  {
    key: "cd-05",
    name: "AWS Solutions Architect — Associate",
    description:
      "Design resilient, high-availability architectures on AWS using services like Auto Scaling, Elastic Load Balancing, CloudFront, ElastiCache, SQS, and SNS. This course goes deep on VPC design, multi-AZ and multi-region strategies, disaster recovery patterns, and cost optimization. You will complete hands-on labs and be prepared to pass the AWS Solutions Architect Associate exam.",
    skillTags: ["AWS", "Architecture", "High Availability", "VPC", "Auto Scaling"],
    level: "intermediate",
    prerequisiteIds: ["cd-04"],
    estHours: 50,
  },
  {
    key: "cd-06",
    name: "CI/CD Pipelines with GitHub Actions",
    description:
      "Continuous integration and delivery automate the path from code commit to production, enabling teams to ship reliably and frequently. This course covers GitHub Actions workflow syntax, building automated test and lint stages, Docker image builds, deployment to AWS/GCP, and environment-specific secrets management. You will build a complete CI/CD pipeline for both a backend API and a React frontend.",
    skillTags: ["CI/CD", "GitHub Actions", "DevOps", "Automation", "Pipelines"],
    level: "intermediate",
    prerequisiteIds: ["cd-02"],
    estHours: 20,
  },
  {
    key: "cd-07",
    name: "Infrastructure as Code with Terraform",
    description:
      "Terraform lets you define your entire cloud infrastructure — servers, networks, databases, and DNS — as version-controlled code, enabling repeatable and auditable deployments. This course covers HCL syntax, providers (AWS, GCP, Azure), state management, modules, remote backends with S3/DynamoDB locking, and workspace-based environment separation. You will provision a complete production-grade AWS environment from scratch using Terraform.",
    skillTags: ["Terraform", "IaC", "AWS", "Infrastructure", "DevOps"],
    level: "advanced",
    prerequisiteIds: ["cd-05"],
    estHours: 35,
  },
  {
    key: "cd-08",
    name: "Site Reliability Engineering (SRE) Practices",
    description:
      "SRE applies software engineering discipline to operations, using SLOs, error budgets, and automation to keep services reliable without sacrificing deployment velocity. This course covers observability (metrics, logs, traces), alerting with Prometheus and Grafana, on-call practices, incident management, post-mortems, and chaos engineering principles. You will instrument a microservices application with OpenTelemetry and build a complete monitoring dashboard.",
    skillTags: ["SRE", "Prometheus", "Grafana", "Observability", "Incident Management"],
    level: "advanced",
    prerequisiteIds: ["cd-03"],
    estHours: 40,
  },
  {
    key: "cd-09",
    name: "Google Cloud Platform — Core Services",
    description:
      "GCP offers best-in-class services for data analytics, machine learning, and Kubernetes, making it a strong choice for AI-driven organizations. This course covers Compute Engine, Cloud Run, BigQuery, Cloud Storage, Cloud SQL, Pub/Sub, and GKE. You will also learn GCP's IAM model, networking, and how to migrate a workload from on-premises to GCP.",
    skillTags: ["GCP", "Google Cloud", "BigQuery", "Cloud Run", "GKE"],
    level: "intermediate",
    prerequisiteIds: ["cd-04"],
    estHours: 35,
  },
  {
    key: "cd-10",
    name: "Security in the Cloud (DevSecOps)",
    description:
      "Security can no longer be bolted on at the end of the development cycle — DevSecOps integrates security scanning and policy enforcement directly into CI/CD pipelines. This course covers OWASP Top 10 vulnerabilities, static analysis security testing (SAST), container image scanning with Trivy, secrets detection, AWS Security Hub, and zero-trust networking principles. You will implement a security gate in a GitHub Actions pipeline.",
    skillTags: ["DevSecOps", "OWASP", "SAST", "Container Security", "Zero Trust"],
    level: "advanced",
    prerequisiteIds: ["cd-06"],
    estHours: 30,
  },

  // ─────────────────────────────────────────────
  // DOMAIN: Data Engineering (DE)
  // ─────────────────────────────────────────────
  {
    key: "de-01",
    name: "SQL & Relational Databases",
    description:
      "Relational databases power the vast majority of business applications, and SQL is the universal language for querying and managing structured data. This course covers SELECT queries, JOINs, aggregations, subqueries, window functions, indexing strategies, and database normalization. You will work with PostgreSQL and design an efficient schema for a real-world e-commerce application.",
    skillTags: ["SQL", "PostgreSQL", "Database Design", "Query Optimization", "Normalization"],
    level: "beginner",
    prerequisiteIds: [],
    estHours: 25,
  },
  {
    key: "de-02",
    name: "Data Warehousing & Dimensional Modeling",
    description:
      "Data warehouses centralize analytical data from multiple operational systems to support business intelligence and reporting at scale. This course covers dimensional modeling (star and snowflake schemas), slowly changing dimensions, ETL vs. ELT patterns, and how to implement a data warehouse on Snowflake or BigQuery. You will design and populate a sales analytics warehouse from scratch.",
    skillTags: ["Data Warehouse", "Snowflake", "BigQuery", "Dimensional Modeling", "ETL"],
    level: "intermediate",
    prerequisiteIds: ["de-01"],
    estHours: 35,
  },
  {
    key: "de-03",
    name: "Apache Spark for Big Data Processing",
    description:
      "Apache Spark is the dominant framework for distributed data processing, capable of handling petabyte-scale datasets across hundreds of nodes using in-memory computation. This course covers Spark architecture (driver, executors, DAG scheduler), the DataFrame and Dataset APIs, Spark SQL, and both batch and streaming processing with Structured Streaming. You will process large public datasets on a cloud cluster using PySpark.",
    skillTags: ["Apache Spark", "PySpark", "Big Data", "Distributed Computing", "Streaming"],
    level: "advanced",
    prerequisiteIds: ["ml-01", "de-01"],
    estHours: 50,
  },
  {
    key: "de-04",
    name: "Data Pipeline Orchestration with Airflow",
    description:
      "Apache Airflow is the industry standard for authoring, scheduling, and monitoring complex data pipelines as directed acyclic graphs (DAGs) in Python. This course covers DAG authoring, operators, sensors, XComs for data passing, dynamic task generation, connection management, and deploying Airflow on Kubernetes with the KubernetesPodOperator. You will build an end-to-end ELT pipeline from an API source to a data warehouse.",
    skillTags: ["Apache Airflow", "Data Pipelines", "DAG", "ETL/ELT", "Orchestration"],
    level: "advanced",
    prerequisiteIds: ["ml-01", "de-02"],
    estHours: 40,
  },
  {
    key: "de-05",
    name: "Kafka — Real-Time Event Streaming",
    description:
      "Apache Kafka is a distributed event streaming platform capable of handling millions of events per second, used by Netflix, Uber, and LinkedIn for real-time data pipelines. This course covers Kafka's publish-subscribe model, topics, partitions, consumer groups, Kafka Streams for stateful processing, and Kafka Connect for source/sink integrations. You will build a real-time clickstream analytics pipeline using Kafka and Spark Streaming.",
    skillTags: ["Apache Kafka", "Event Streaming", "Real-Time", "Kafka Streams", "Pub/Sub"],
    level: "advanced",
    prerequisiteIds: ["de-03"],
    estHours: 40,
  },
  {
    key: "de-06",
    name: "dbt — Data Transformation in the Modern Data Stack",
    description:
      "dbt (data build tool) brings software engineering best practices — version control, testing, and documentation — to SQL-based data transformations inside your warehouse. This course covers dbt models, sources, seeds, tests, macros, incremental models, and how to integrate dbt into a CI/CD pipeline with Airflow scheduling. You will build a complete analytics layer on top of a Snowflake data warehouse.",
    skillTags: ["dbt", "Data Transformation", "SQL", "Analytics Engineering", "Data Modeling"],
    level: "intermediate",
    prerequisiteIds: ["de-02"],
    estHours: 25,
  },
  {
    key: "de-07",
    name: "Data Quality & Governance",
    description:
      "Poor data quality is estimated to cost organizations trillions annually in bad decisions. This course covers data quality dimensions (completeness, accuracy, consistency, timeliness), implementing Great Expectations for automated pipeline validation, data cataloging with Apache Atlas or DataHub, and lineage tracking. You will implement a data quality framework that runs as part of an Airflow pipeline.",
    skillTags: ["Data Quality", "Great Expectations", "Data Governance", "Data Catalog", "Lineage"],
    level: "advanced",
    prerequisiteIds: ["de-04"],
    estHours: 30,
  },
  {
    key: "de-08",
    name: "Cloud Data Engineering on AWS",
    description:
      "AWS provides a fully managed data engineering stack with Glue (serverless ETL), Athena (serverless SQL), Redshift (data warehouse), Kinesis (streaming), and Lake Formation (data lake governance). This course covers architecting a lakehouse on AWS, using AWS Glue crawlers and the Glue Data Catalog, querying S3 data with Athena, and building streaming pipelines with Kinesis Data Streams and Firehose.",
    skillTags: ["AWS Glue", "Redshift", "Athena", "Kinesis", "Data Lake"],
    level: "advanced",
    prerequisiteIds: ["cd-05", "de-03"],
    estHours: 45,
  },
  {
    key: "de-09",
    name: "Analytical SQL & Window Functions",
    description:
      "Window functions are among the most powerful SQL features for analytical queries, enabling you to compute running totals, moving averages, rankings, and session analysis without self-joins or subqueries. This course covers PARTITION BY, ORDER BY, frame specifications (ROWS/RANGE), and every window function from ROW_NUMBER to LAST_VALUE. You will solve real business analytics problems in PostgreSQL and BigQuery.",
    skillTags: ["SQL", "Window Functions", "Analytics", "BigQuery", "PostgreSQL"],
    level: "intermediate",
    prerequisiteIds: ["de-01"],
    estHours: 20,
  },
  {
    key: "de-10",
    name: "Feature Engineering & Feature Stores",
    description:
      "Feature engineering — transforming raw data into the inputs that ML models actually learn from — is consistently cited as the highest-impact activity in improving model performance. This course covers encoding techniques, handling missing values, feature selection methods (mutual information, RFE), time-series feature extraction, and how to manage features at scale using a feature store (Feast or Tecton). You will build features for a fraud detection model and serve them in real-time.",
    skillTags: ["Feature Engineering", "Feature Store", "ML Pipeline", "Feast", "Data Preprocessing"],
    level: "advanced",
    prerequisiteIds: ["ml-03", "de-04"],
    estHours: 35,
  },
];

module.exports = courses;
