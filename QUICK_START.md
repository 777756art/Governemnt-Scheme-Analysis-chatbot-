# Quick Start Guide - Indian Government Scheme Assistant

## 🚀 Start Using the Chatbot

### For Developers
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 💡 How to Use the Chatbot

### Step 1: Ask a Question
Type your query about government schemes in the input box at the bottom. Examples:
- "Tell me about PM-KISAN"
- "Startup schemes for women"
- "Agricultural insurance schemes"
- "Employment programs for youth"

### Step 2: View Results
The chatbot will display:
- Relevant scheme names with categories
- Brief descriptions
- Number of matches found

### Step 3: Explore Details
Click the **+** button on any scheme card to expand and see:
- ✅ Eligibility criteria
- 💰 Key benefits
- 📝 Application process steps
- 🔗 Official website link

### Step 4: Learn More
Click "Visit Official Website" to access government portals for official information.

---

## 🎯 Example Queries to Try

### Category-Based Searches
- "Agriculture schemes"
- "Business and startup schemes"
- "Finance and banking schemes"
- "Employment and job schemes"
- "Healthcare schemes"

### Specific Scheme Searches
- "PM-KISAN"
- "MUDRA Yojana"
- "Startup India"
- "Ayushman Bharat"
- "PMJDY"

### Eligibility-Based Searches
- "Schemes for women"
- "Schemes for farmers"
- "Schemes for students"
- "Schemes for unemployed youth"
- "Schemes for self-employment"

### Benefit-Based Searches
- "Loan schemes"
- "Insurance schemes"
- "Training schemes"
- "Income support schemes"
- "Free education schemes"

---

## 🎨 User Interface Guide

### Sidebar (Left)
- **Quick Suggestions**: Pre-written queries to get started
- **Featured Schemes**: Most popular government schemes
- **Categories**: Browse by scheme type

### Header (Top)
- **Menu Icon**: Toggle sidebar visibility
- **Status Indicator**: Shows chatbot availability
- **Responsive Design**: Works on all screen sizes

### Chat Area (Center)
- **User Messages**: Blue gradient bubbles on the right
- **Assistant Messages**: Gray gradient bubbles on the left
- **Auto-scroll**: Automatically scrolls to latest message
- **Loading Indicator**: Shows when processing queries

### Input Area (Bottom)
- **Text Box**: Type your question
- **Send Button**: Click to send (or press Enter)
- **Keyboard Shortcuts**:
  - `Enter` → Send message
  - `Shift + Enter` → New line in message
  - `Tab` → Navigate suggestions

---

## 📊 Featured Schemes Overview

### 🌾 Agriculture (3 schemes)
1. **PM-KISAN** - ₹6,000/year direct income support
2. **Fasal Bima Yojana** - Agricultural insurance
3. (Plus more in the full list)

### 💼 Business (3 schemes)
1. **MUDRA Yojana** - Loans up to ₹10 lakh
2. **Startup India** - Holistic startup support
3. **Stand Up India** - For SC/ST and women

### 💰 Finance (2 schemes)
1. **PMJDY** - Zero-balance bank accounts
2. **PMJJBY** - Life insurance ₹2 lakh

### 👔 Employment (4 schemes)
1. **PMEGP** - Self-employment loans
2. **NRLM** - Rural livelihood support
3. **Deen Dayal Yojana** - Skill training
4. **ABRY** - Vocational training

### 🏥 Healthcare & Housing (3 schemes)
1. **Ayushman Bharat** - Health insurance ₹5 lakh
2. **Swachh Bharat** - Sanitation facilities
3. **PM Awas Yojana** - Affordable housing

### 🎓 Education (1 scheme)
1. **PM Scholarship Scheme** - Merit scholarships

---

## 🔍 RAG Search Technology Explained

The chatbot uses **Retrieval-Augmented Generation (RAG)** to find relevant schemes:

1. **Input Processing**: Your query is analyzed and broken into keywords
2. **Scheme Matching**: Keywords are matched against scheme names, descriptions, and tags
3. **Relevance Scoring**: Each scheme gets a score based on how well it matches
4. **Result Ranking**: Top 5 most relevant schemes are returned
5. **Response Generation**: A natural language response with scheme details

### Why RAG is Better
✅ Fast and accurate results  
✅ Works offline (no internet needed after loading)  
✅ Understands context from multiple keywords  
✅ Returns most relevant schemes first  

---

## 💻 Features Overview

### ✨ Smart Search
- Multi-keyword matching
- Category-based filtering
- Contextual understanding
- Flexible query matching

### 🎨 Modern Interface
- Dark theme with blue accents
- Gradient backgrounds
- Smooth animations
- Responsive design

### 📱 Mobile Friendly
- Works on phones, tablets, desktops
- Touch-optimized buttons
- Collapsible sidebar
- Full-screen chat view

### ♿ Accessible
- Keyboard navigation
- High contrast colors
- Semantic HTML
- Screen reader compatible

### 🔒 Privacy First
- All processing on your device
- No data sent to servers
- No tracking or analytics
- Works offline

---

## 🎯 Quick Tips

### Get Better Results
- Be specific: "PM-KISAN for farmers" instead of "schemes"
- Use scheme names directly: "MUDRA Yojana"
- Ask about categories: "startup schemes"

### Explore More
- Expand each scheme card for full details
- Click official links for government pages
- Try related searches for alternatives
- Check eligibility carefully

### Mobile Usage
- Tap menu icon to hide sidebar and expand chat
- Use landscape mode for better view
- Tap scheme cards to expand/collapse
- Large buttons for easy touch

---

## ❓ Frequently Asked Questions

**Q: Do I need internet to use this?**  
A: Internet is needed only to load the page initially. After that, everything works offline.

**Q: Can I share this with others?**  
A: Yes! Share the website link. It works on any device with a web browser.

**Q: How often is scheme data updated?**  
A: The scheme database can be updated by editing `src/data/schemes.ts` and rebuilding.

**Q: Can I add more schemes?**  
A: Yes! Developers can add schemes by editing the schemes database and rebuilding.

**Q: Is my data secure?**  
A: Completely secure! Nothing is sent to any server. All processing happens locally on your device.

**Q: Which schemes does it cover?**  
A: 15+ major Indian government schemes covering agriculture, business, finance, employment, healthcare, housing, and education.

**Q: Can it help me apply?**  
A: The chatbot provides information and links to official websites where you can apply directly.

---

## 🚀 Getting Started Path

### For First-Time Users
1. Read the welcome message
2. Click a suggestion from the sidebar
3. View the results
4. Expand a card to see details
5. Follow the application process

### For Scheme Hunters
1. Know what you need (loan, training, insurance, etc.)
2. Search by that need
3. Compare results
4. Check eligibility
5. Visit official sites for application

### For Government Officials
1. Use as citizen information tool
2. Share with beneficiaries
3. Customize with local schemes
4. Integrate with portals

---

## 📞 Support & Resources

**Need Help?**
- Check README.md for detailed documentation
- See IMPLEMENTATION_SUMMARY.md for technical details
- Official scheme links are provided in each card
- Check government websites for specific eligibility

**Report Issues?**
- Check browser console for errors
- Ensure JavaScript is enabled
- Try a different browser
- Clear cache and reload

---

## 🎓 Learn More

### Components
- **SchemesChatbot**: Main application logic
- **ChatMessage**: Message display and formatting
- **SchemeCard**: Expandable scheme information
- **InputArea**: User message input
- **Header**: Top navigation bar
- **SidebarSuggestions**: Quick search suggestions

### Data Structure
Each scheme includes:
- Name and category
- Description and keywords
- Eligibility criteria
- Benefits and features
- Application steps
- Official website link

### Technologies
- React 19.2.3 for UI
- TypeScript for type safety
- Tailwind CSS for styling
- Vite for fast bundling
- Custom RAG algorithm

---

## 🌟 Pro Tips

1. **Exact Names Work Best**: "PM-KISAN" gets better results than "kisan"
2. **Use Multiple Keywords**: "startup loan for women" finds more than "startup"
3. **Check Eligibility First**: Always expand cards to verify you're eligible
4. **Use Official Links**: Click the official website link for authoritative info
5. **Try Variations**: If one search doesn't work, try different keywords
6. **Bookmark Official Sites**: Save government portals for easy access
7. **Share Information**: Help others by sharing relevant scheme details

---

**Start exploring government schemes now!** 🎯  
Type your first question above and get instant, accurate information about Indian government schemes.

*Empowering Citizens with Scheme Information* 💪
