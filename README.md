# Indian Government Scheme Analysis Chatbot

A sophisticated RAG (Retrieval-Augmented Generation) powered chatbot that helps users find and understand Indian government schemes. Built with React, TypeScript, Tailwind CSS, and Vite.

## 🎯 Features

### Core Functionality
- **RAG-Based Search**: Intelligent retrieval of relevant government schemes using semantic matching
- **Comprehensive Scheme Database**: 15+ major Indian government schemes with full details
- **Smart Query Understanding**: Tokenization and keyword matching for accurate results
- **Expandable Scheme Cards**: Detailed information on eligibility, benefits, and application process

### User Interface
- **Modern Dark Theme**: Sleek slate and blue color scheme
- **Responsive Design**: Fully functional on desktop, tablet, and mobile devices
- **Collapsible Sidebar**: Quick access to suggestions and featured schemes
- **Real-time Chat Interface**: Smooth message display with typing indicators
- **Interactive Elements**: Expandable cards, hover effects, and smooth transitions
- **Accessibility**: Semantic HTML and keyboard navigation support

### Design Features
- Gradient backgrounds and animations
- Blob-style background animations
- Smooth scroll behavior
- Custom scrollbar styling
- Toast-like notifications for feedback
- Mobile-first responsive design

## 📊 Included Schemes

1. **PM-KISAN** - Direct income support for farmers (Agriculture)
2. **MUDRA Yojana** - Loans for small businesses (Business)
3. **Fasal Bima Yojana** - Agricultural insurance (Agriculture)
4. **PMJDY** - Zero-balance bank accounts (Finance)
5. **PMEGP** - Self-employment through loans (Employment)
6. **NRLM** - Rural livelihood support (Employment)
7. **Startup India** - Holistic startup ecosystem (Business)
8. **Stand Up India** - Loans for SC/ST and women entrepreneurs (Business)
9. **Ayushman Bharat** - Health insurance coverage (Healthcare)
10. **Swachh Bharat Mission** - Sanitation and cleanliness (Healthcare)
11. **Pradhan Mantri Awas Yojana** - Affordable housing (Housing)
12. **PMJJBY** - Life insurance coverage (Finance)
13. **Deen Dayal Upadhyaya Scheme** - Skill development (Employment)
14. **PM Scholarship Scheme** - Merit scholarships (Education)
15. **ABRY** - Vocational training and employment (Employment)

## 🏗️ Architecture

### RAG Implementation
The chatbot uses a keyword-based retrieval system that:
1. **Tokenizes** user queries into meaningful tokens
2. **Matches** tokens against scheme keywords, names, and descriptions
3. **Scores** schemes based on relevance (exact matches, keyword matches, partial matches)
4. **Ranks** results and returns top 5 most relevant schemes
5. **Generates** natural language responses with detailed information

### Component Structure
```
src/
├── components/
│   ├── SchemesChatbot.tsx      # Main chatbot container
│   ├── ChatMessage.tsx         # Message display component
│   ├── SchemeCard.tsx          # Scheme information card
│   ├── InputArea.tsx           # Message input interface
│   ├── Header.tsx              # Header with controls
│   └── SidebarSuggestions.tsx  # Quick suggestion buttons
├── data/
│   └── schemes.ts              # Scheme database with metadata
├── utils/
│   ├── rag.ts                  # RAG retrieval algorithm
│   └── cn.ts                   # Utility for class merging
├── App.tsx                     # Root component
├── main.tsx                    # Entry point
└── index.css                   # Global styles with animations
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## 💡 How the RAG Works

The Retrieval-Augmented Generation system works in three stages:

### 1. **Query Processing**
- User input is tokenized into lowercase, alphanumeric tokens
- Tokens shorter than 3 characters are filtered out
- Special characters are removed

### 2. **Relevance Scoring**
Schemes are scored based on:
- **Exact Name Match** (50 points): When entire query matches scheme name
- **Keyword Match** (20 points each): When tokens match scheme keywords
- **Description Match** (10 points each): When tokens appear in description
- **Partial Match** (5 points each): When tokens appear anywhere in scheme info

### 3. **Ranking & Retrieval**
- Schemes are ranked by total relevance score (highest first)
- Top 5 most relevant schemes are returned
- If score is 0, schemes are filtered out
- Results are presented with full details

### Example Queries
- "Tell me about PM-KISAN" → Exact match on scheme name
- "Startup schemes in India" → Keywords: startup, business
- "Schemes for farmers" → Keywords: agriculture, farming
- "Women entrepreneurship" → Category: Business + women eligibility

## 🎨 Tailwind Customization

Key color classes used:
- `from-slate-900` to `to-slate-900`: Base background
- `from-blue-600` to `blue-500`: Primary accent
- `from-slate-700` to `slate-600`: Card backgrounds
- Category-specific badges: Green (Agriculture), Purple (Business), Blue (Finance), Orange (Employment), Red (Healthcare), Indigo (Education)

## 🔧 Technologies Used

- **Frontend Framework**: React 19.2.3
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 4.1.17
- **Language**: TypeScript 5.9.3
- **State Management**: React Hooks (useState, useRef, useEffect)

## 📱 Responsive Breakpoints

- Mobile: <640px (full width, sidebar hidden)
- Tablet: 640px-1024px (adaptive layout)
- Desktop: >1024px (sidebar + main chat)

## ⌨️ Keyboard Shortcuts

- **Enter**: Send message
- **Shift + Enter**: New line in message
- **Tab**: Navigate between suggestions

## 🔒 Data Privacy

- All processing happens client-side
- No data is sent to external servers
- User queries are not stored or logged
- Scheme information is local to the application

## 🤝 Contributing

To add more schemes:
1. Edit `src/data/schemes.ts`
2. Add scheme object with all required fields
3. Include keywords array for better matching
4. Rebuild with `npm run build`

## 📄 Scheme Data Structure

```typescript
{
  id: string;
  name: string;
  category: string;
  description: string;
  keywords: string[];
  eligibility?: string[];
  benefits?: string[];
  application_process?: string[];
  official_link?: string;
}
```

## 🎯 Future Enhancements

- [ ] Multi-language support (Hindi, Regional languages)
- [ ] Eligibility calculator based on user inputs
- [ ] Direct application portal integration
- [ ] Success stories and testimonials
- [ ] Document upload for automated eligibility checking
- [ ] API integration for real-time scheme updates
- [ ] User accounts and saved schemes
- [ ] Voice input support
- [ ] PDF export of scheme details

## 📞 Support

For issues or queries about specific schemes, refer to the official government websites linked in each scheme card.

## 📜 License

This project is open source and available under the MIT License.

---

**Developed with ❤️ for Indian Citizens**

*Helping connect people with government schemes that can transform their lives.*
