# Smart Zero-Capital Income Playbooks

A Next.js site that shares ethical, fast-launch strategies for earning money without upfront capital. The content focuses on skill-based services, community-led distribution, and compliant operations.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` to explore the site locally.

### 3. Build for production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css    // Global styling
│   ├── layout.js      // Root layout and metadata
│   └── page.js        // Landing page content
├── next.config.mjs    // Next.js configuration
├── package.json       // Scripts and dependencies
└── README.md
```

## Deployment

The project is ready for Vercel deployment:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-7ef7ac74
```

After deployment, confirm the production URL: `https://agentic-7ef7ac74.vercel.app`.

## License

Open source under the MIT License.
