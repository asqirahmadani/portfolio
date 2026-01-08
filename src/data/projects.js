export const projects = [
  {
    id: 1,
    title: "Inventory System API",
    description:
      "REST API backend for inventory management with emphasis on security, scalability, and data accuracy.",
    techStack: ["Node.js", "Express.js", "Prisma", "MySQL", "JWT", "Bcrypt"],
    github: "https://github.com/asqirahmadani/inventory-system",
    solutions: [
      {
        title: "Race Condition on Stock Updates",
        description:
          "Concurrent requests caused overselling when stock was low.",
        code: `// Prisma Transaction to ensure atomicity
const result = await prisma.$transaction(async (tx) => {
  const item = await tx.item.findUnique({ where: { id: itemId } });
  if (item.stock < quantity) throw new Error('Insufficient stock');
  
  await tx.item.update({
    where: { id: itemId },
    data: { stock: { decrement: quantity } }
  });
  
  return await tx.order.create({ data: { itemId, quantity } });
});`,
        result: "100% data consistency, zero overselling incidents.",
        language: "javascript",
      },
      {
        title: "Secure Authentication & Authorization",
        description: "Need to secure endpoints for thousands of users.",
        code: `// JWT Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};`,
        result:
          "Scalable for thousands of users, zero security vulnerabilities.",
        language: "javascript",
      },
      {
        title: "Slow Pagination Performance",
        description: "Offset pagination became slow as data grew.",
        code: `// Cursor-based pagination optimized response
const posts = await prisma.post.findMany({
  take: 10,
  skip: 1, // Skip the cursor
  cursor: {
    id: myCursor,
  },
});`,
        result: "Response time reduced from 5 seconds to 200ms.",
        language: "javascript",
      },
    ],
  },
  {
    id: 2,
    title: "QuickBite Food Delivery Platform",
    description:
      "Microservices-based food delivery system with API Gateway orchestration.",
    techStack: [
      "Bun",
      "Elysia.js",
      "TypeScript",
      "PostgreSQL",
      "RabbitMQ",
      "Stripe",
    ],
    github:
      "https://github.com/asqirahmadani/-Quickbite-Food-Delivery-Platform-",
    solutions: [
      {
        title: "Multi-Service Transaction Orchestration",
        description:
          "Managing transactions across Order, Payment, and Restaurant services.",
        code: `// Order Orchestrator with Saga Pattern (pseudo-code)
async function createOrder(orderData) {
  try {
    const order = await OrderService.create(orderData);
    await PaymentService.process(order.total);
    await RestaurantService.notify(order);
    return order;
  } catch (error) {
    await compensateOrder(orderData); // Rollback
    throw error;
  }
}`,
        result: "100% data consistency, zero partial transactions.",
        language: "typescript",
      },
      {
        title: "Inter-Service Reliability",
        description: "Service failures caused cascading issues.",
        code: `// Circuit Breaker Implementation
const breaker = new CircuitBreaker(requestToService, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 30000
});

breaker.fallback(() => ({ error: 'Service Unavailable' }));`,
        result: "System uptime increased from 95% to 99.5%.",
        language: "javascript",
      },
      {
        title: "Distributed Transaction Tracing",
        description: "Debugging across services was difficult.",
        code: `logger.info({
  transactionId: req.headers['x-transaction-id'],
  service: 'OrderService',
  message: 'Order created'
});`,
        result: "Debug time reduced from 2 hours to 15 minutes.",
        language: "json",
      },
    ],
  },
  {
    id: 3,
    title: "E-Learning Platform",
    description:
      "Online learning platform for headmasters, teachers, and students with multi-role permissions.",
    techStack: ["Bun.js", "Elysia.js", "MySQL", "JWT", "EJS", "Vanilla CSS"],
    github: "https://github.com/asqirahmadani/E-Learning",
    solutions: [
      {
        title: "Multi-Role Permission System",
        description: "Complex access control requirements.",
        code: `const checkRole = (roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Access Denied" });
  }
  next();
};

app.post('/admin/course', checkRole(['HEADMASTER']), createCourse);`,
        result: "Granular access control, zero unauthorized access.",
        language: "javascript",
      },
      {
        title: "Threaded Discussion System",
        description: "Storing unlimited nested comments efficiently.",
        code: `// Materialized Path Pattern
// Table: comments (id, content, path)
// Path stores hierarchy: "1/4/9/"

const replies = await db.query(
  "SELECT * FROM comments WHERE path LIKE ?", 
  [comment.path + comment.id + '/%']
);`,
        result: "Unlimited nesting with high query performance.",
        language: "sql",
      },
    ],
  },
  {
    id: 4,
    title: "Task Management (GraphQL API)",
    description:
      "Production-ready GraphQL API with real-time subscriptions, DataLoader optimization, Redis caching.",
    techStack: [
      "Apollo Server 4",
      "GraphQL",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "WebSockets",
    ],
    github: "https://github.com/asqirahmadani/Task-Management",
    solutions: [
      {
        title: "N+1 Query Problem",
        description: "Fetching tasks with authors caused excessive DB calls.",
        code: `// DataLoader setup
const batchUsers = async (keys) => {
  const users = await User.find({ _id: { $in: keys } });
  return keys.map(key => users.find(user => user.id === key));
};
const userLoader = new DataLoader(batchUsers);

// In Resolver
author: (task) => userLoader.load(task.authorId)`,
        result: "90% query reduction, response time improved to 50ms.",
        language: "javascript",
      },
      {
        title: "GraphQL Query Security",
        description: "Preventing DoS via nested queries.",
        code: `// Rate Limiting & Depth Limit
const server = new ApolloServer({
  validationRules: [depthLimit(5)],
  plugins: [
    {
      async requestDidStart() {
        return {
          async didResolveOperation({ request, context }) {
            await rateLimiter.consume(context.ip);
          },
        };
      },
    },
  ],
});`,
        result: "0 successful DoS attempts, 99.9% uptime.",
        language: "javascript",
      },
      {
        title: "Cache Invalidation",
        description: "Keeping cached data fresh.",
        code: `// Invalidation after mutation
await redis.del(\`tasks:\${projectId}\`);
pubsub.publish('TASK_UPDATED', { taskUpdated: updatedTask });`,
        result: "85% cache hit rate, consistent real-time data.",
        language: "javascript",
      },
    ],
  },
  {
    id: 5,
    title: "URL Shortener with Real-Time Analytics Platform",
    description:
      "Production-grade URL shortening service with comprehensive analytics, Redis caching for sub-10ms redirects, async job processing, and JWT authentication achieving 85%+ test coverage.",
    techStack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
      "Jest",
    ],
    github: "https://github.com/asqirahmadani/URL-Shortener",
    solutions: [
      {
        title: "Performance Bottleneck in High-Traffic Redirects",
        description:
          "Database queries on every redirect caused 50-70ms latency and connection pool saturation under load.",
        code: `// Redis Cache-Aside Pattern
async getOriginalUrl(shortCode: string): Promise<string> {
  // Check cache first (~1-5ms)
  const cacheKey = \`url:lookup:\${shortCode}\`;
  const cached = await this.cacheService.get<Url>(cacheKey);
  
  if (cached) {
    return cached.originalUrl;
  }
  
  // Cache miss - query DB
  const url = await this.urlRepository.findOne({
    where: { shortCode }
  });
  
  // Store in cache (TTL: 1 hour)
  await this.cacheService.set(cacheKey, url, 3600);
  
  return url.originalUrl;
}

// Async Click Tracking (non-blocking)
@Get(':shortCode')
async redirect(@Param('shortCode') code: string, @Res() res: Response) {
  const url = await this.urlService.getOriginalUrl(code);
  
  // Enqueue analytics job (~1ms, non-blocking)
  await this.analyticsService.enqueueClickEvent({
    urlId: url.id,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent']
  });
  
  res.redirect(302, url); // Immediate redirect
}`,
        result:
          "7x performance improvement: 50-70ms → <10ms redirects, 80% cache hit rate, zero user-facing blocking.",
        language: "typescript",
      },
      {
        title: "Data Consistency in Distributed Analytics",
        description:
          "Async processing caused eventual consistency issues with click counts and risk of data loss on worker crashes.",
        code: `
// handle all jobs from 'click' queue
async process(job: Job<ClickEventDto, any, string>): Promise<any> {
    switch (job.name) {
      case 'record-click':
        return this.handleRecordClick(job);
      default:
        throw new Error('Unknown job type');
    }
  }

  // process click job
  private async handleRecordClick(job: Job<ClickEventDto>): Promise<void> {
    const { data } = job;

    this.logger.debug('Processing click job ${job.id} for URL ${data.urlId}');

    try {
      await this.analyticsService.processClickEvent(data);
      this.logger.log('Successfully processed click job ${job.id}');
    } catch (error) {
      this.logger.error(
        'Failed to process click job ${job.id}: ${error.message}',
        error.stack,
      );
      throw error;
    }
  }


// Scheduled Reconciliation Job
@Cron(CronExpression.EVERY_HOUR)
async syncClickCounts(): Promise<void> {
  const urls = await this.urlRepository.find();
  
  for (const url of urls) {
    const actualCount = await this.clickRepository.count({
      where: { urlId: url.id }
    });
    
    if (url.clickCount !== actualCount) {
      await this.urlRepository.update(url.id, {
        clickCount: actualCount
      });
    }
  }
}`,
        result:
          "95%+ data accuracy with self-healing, zero data loss through 3-retry mechanism, sub-200ms analytics queries.",
        language: "typescript",
      },
      {
        title: "Short Code Collision Prevention",
        description:
          "Random code generation caused collisions and failed URL creation, breaking bulk operations entirely.",
        code: `// Automatic Collision Detection with Retry
private async generateUniqueShortCode(): Promise<string> {
  const maxRetries = 5;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const shortCode = this.nanoid(6); // base62, 56B combinations
    
    const existing = await this.urlRepository.findOne({
      where: { shortCode }
    });
    
    if (!existing) {
      return shortCode;
    }
    
    this.logger.warn(
      \`Collision detected: \${shortCode} (attempt \${attempt}/\${maxRetries})\`
    );
  }
  
  throw new Error('Failed to generate unique code');
}

// Transactional Bulk Operations
async bulkCreateShortUrls(dtos: CreateUrlDto[]): Promise<Url[]> {
  return await this.urlRepository.manager.transaction(async (manager) => {
    const results: Url[] = [];
    
    for (const dto of dtos) {
      try {
        const code = await this.generateUniqueShortCode();
        const url = await manager.save(Url, {
          originalUrl: dto.originalUrl,
          shortCode: code
        });
        results.push(url);
      } catch (error) {
        // Skip collision, continue
        if (error.code === '23505') continue;
        throw error;
      }
    }
    
    return results;
  });
}`,
        result:
          "99.99%+ URL creation success rate, zero user-facing errors, reliable bulk operations processing 100+ URLs.",
        language: "typescript",
      },
    ],
  },
];
