# BiogasHub

A modern Next.js web application for connecting and managing stakeholders in biogas projects, with an integrated Contract Lifecycle Management (CLM) system for project finance scenarios. Built with a clean, user-friendly interface and a beautiful green, nature-based theme supporting circular economy initiatives.

## Features

### 🌿 Core Functionality

- **Stakeholder Network**: Connect with investors, project developers, farmers, and energy companies in the biogas ecosystem
- **Project Management**: Track biogas projects with real-time progress monitoring, milestones, and stakeholder collaboration
- **Contract Lifecycle Management (CLM)**: Comprehensive contract management system for project finance agreements including:
  - Contract creation and tracking
  - Milestone-based payments
  - Document management
  - Activity logging
  - Status monitoring (Draft, Active, Pending, Completed)
- **Regulatory AI Advisory**: Interactive AI-powered regulatory guidance system for decarbonisation compliance:
  - GPT-powered chat interface for instant regulatory advice
  - Guidance on environmental regulations, permits, and compliance
  - Carbon reporting and emissions reduction strategies
  - Government incentives and renewable energy standards
  - Real-time interactive Q&A for regulatory questions
- **Clean UI/UX**: Modern, intuitive interface with a nature-inspired green theme

### 🎨 Design Features

- Beautiful green color scheme reflecting circular economy values
- Responsive design for desktop and mobile devices
- Clean, minimalist interface focused on usability
- Smooth transitions and hover effects
- Icon-based navigation using Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Set up OpenAI API (optional, for Regulatory AI feature):
   - Create a `.env.local` file in the root directory
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_api_key_here
     ```
   - Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
   - Note: The Regulatory AI feature will work with helpful fallback messages even without an API key

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
bgassd/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx         # Main navigation component
│   │   └── RegulatoryAI.tsx       # AI chat interface component
│   ├── api/
│   │   └── regulatory-ai/
│   │       └── route.ts           # OpenAI API integration endpoint
│   ├── contracts/
│   │   ├── page.tsx              # Contract listing page (CLM)
│   │   └── [id]/
│   │       └── page.tsx          # Contract detail page
│   ├── projects/
│   │   ├── page.tsx              # Projects listing page
│   │   └── [id]/
│   │       └── page.tsx          # Project detail page
│   ├── regulatory/
│   │   └── page.tsx              # Regulatory advisory hub page
│   ├── stakeholders/
│   │   ├── page.tsx              # Stakeholders listing page
│   │   └── [id]/
│   │       └── page.tsx          # Stakeholder detail page
│   ├── layout.tsx                # Root layout with navigation
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles with green theme
```

## Key Technologies

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Date-fns**: Date formatting utilities
- **OpenAI API**: GPT integration for regulatory advisory (optional)

## Features Explained

### Contract Lifecycle Management (CLM)

The CLM system is designed specifically for project finance scenarios in biogas projects:

1. **Contract Types**: Finance, Supply, Purchase, Partnership, Service
2. **Milestone Tracking**: Payment milestones with progress monitoring
3. **Party Management**: Multiple stakeholders per contract
4. **Document Management**: Upload and track contract documents
5. **Activity Logging**: Comprehensive audit trail
6. **Status Workflow**: Draft → Pending → Active → Completed

### Stakeholder Management

- Search and filter stakeholders by type (Investor, Producer, Developer, Utility)
- View stakeholder profiles with contact information
- Track associated projects and contracts
- Monitor investment totals and project counts

### Project Management

- Project overview with capacity, location, and investment details
- Progress tracking with visual progress bars
- Milestone management
- Stakeholder association
- Contract linking

### Regulatory AI Advisory

The Regulatory AI feature provides interactive guidance for decarbonisation compliance:

1. **Interactive Chat Interface**: Floating chat widget accessible from any page
2. **GPT-Powered Responses**: Uses OpenAI's GPT models for intelligent regulatory advice
3. **Specialized Knowledge**: Focused on:
   - Environmental regulations and EPA compliance
   - Renewable energy standards (RPS, RECs)
   - Carbon reporting (GHG reporting, carbon credits)
   - Permits and licensing requirements
   - Government incentives and tax credits
   - International climate agreements
4. **Conversation History**: Maintains context across the conversation
5. **Regulatory Hub Page**: Dedicated page with topics, FAQs, and resources

**Setup Instructions**:
- The Regulatory AI requires an OpenAI API key for full functionality
- Set `OPENAI_API_KEY` in your `.env.local` file
- Without an API key, the system provides helpful fallback guidance
- Default model: `gpt-4o-mini` (cost-effective), can be changed to `gpt-4` for better performance

## Future Enhancements

- User authentication and authorization
- Database integration (currently using mock data)
- Real-time notifications
- Advanced search and filtering
- Export/import functionality for contracts
- Email integration
- Calendar/scheduling features
- Analytics and reporting dashboard

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)

## License

This project is open source and available for modification and use.
