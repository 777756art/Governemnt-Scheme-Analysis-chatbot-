# 🧪 Testing Guide - All Applications Rejected

This guide shows you how to test that ALL loan applications are properly rejected with the integrated chatbot.

---

## 🚀 Quick Start

### Step 1: Run the Application
```bash
npm install
npm run dev
```

Visit: `http://localhost:5173`

---

## 👤 Step 2: Sign Up & Login

### Create Account:
- **Username:** testuser
- **Email:** test@example.com
- **Password:** password123
- Click "Sign Up"

### Login:
- **Username:** testuser
- **Password:** password123
- Click "Login"

---

## 📝 Step 3: Create Loan Application

Fill in the form with ANY data (rejection happens for all):

### Example Data:
- **Full Name:** John Doe
- **Age:** 35
- **Credit Score:** 750 (even with perfect credit!)
- **Loan Amount:** $50,000
- **Annual Income:** $100,000
- **Employment Type:** Employed
- **Loan Term:** 12 months
- **Own Property:** Yes
- **Dependents:** 0

Click **"Submit Application"**

---

## ✅ Step 4: Verify Rejection

### Results Page Shows:
- ❌ **Status:** REJECTED (Red theme)
- 📊 **Confidence:** 85-95% (high confidence in rejection)
- ⚠️ **Risk Score:** 88-95% (very high risk)
- 💰 **Monthly EMI:** Calculated amount

### Message Displayed:
```
"Your application could not be approved at this time 
due to our strict lending criteria."
```

---

## 🤖 Step 5: Test Chatbot

### Chat messages to test:

#### Test 1: Ask about rejection
**Type:** "Why was my application rejected?"
**Bot Response:** 
"Your application was declined due to our strict lending criteria. To improve: (1) Increase your credit score above 750, (2) Reduce your debt-to-income ratio, (3) Improve your employment stability, (4) Wait 3-6 months and reapply."

#### Test 2: Ask how to improve
**Type:** "How can I improve my profile?"
**Bot Response:**
"To improve your chances in future: (1) Build credit history, (2) Increase savings, (3) Get stable employment, (4) Reduce existing debts, (5) Acquire property/assets."

#### Test 3: Ask about credit score
**Type:** "What about my credit score?"
**Bot Response:**
"Your credit score is crucial! We recommend: (1) Pay all bills on time, (2) Reduce credit card balances, (3) Avoid new credit inquiries. Target: 750+ for better approval chances."

#### Test 4: Ask about reapplication
**Type:** "When can I reapply?"
**Bot Response:**
"You can reapply after 3-6 months once you have improved your financial profile. Focus on: credit score, income, and debt reduction."

#### Test 5: Ask about EMI
**Type:** "How is EMI calculated?"
**Bot Response:**
"EMI (Equated Monthly Installment) = Loan amount x Interest x Months. Our model considers your monthly EMI capacity."

#### Test 6: Ask about employment
**Type:** "What about employment?"
**Bot Response:**
"Stable employment is critical. Full-time employment is preferred. Self-employed must show 2+ years of income history with tax returns."

#### Test 7: Ask about debt
**Type:** "What's the debt ratio requirement?"
**Bot Response:**
"Reduce existing debts before applying. Keep debt-to-income ratio below 36%. Pay off high-interest debt first."

---

## 📥 Step 6: Download Report

Click **"Download Report"** button

### File Generated:
- **Name:** `loan-rejection-John Doe.txt`
- **Content includes:**
  - Applicant details
  - Financial information
  - Prediction result (REJECTED)
  - Confidence score
  - Risk score
  - 6 recommendations for improvement
  - Reapplication timeline

### Report Preview:
```
LOAN PREDICTION REPORT
Applicant: John Doe
Date: [current date]

PERSONAL INFORMATION
Age: 35
Employment: Employed
Own Property: Yes
Dependents: 0

FINANCIAL INFORMATION
Annual Income: $100,000
Credit Score: 750
Loan Amount: $50,000
Loan Term: 12 months
Monthly EMI: $4,296

PREDICTION RESULT
Status: Rejected
Confidence: 85%
Risk Score: 95%

RECOMMENDATIONS FOR IMPROVEMENT
- Increase credit score above 750
- Reduce debt-to-income ratio below 36%
- Ensure stable full-time employment
- Build savings and emergency fund
- Consider acquiring property/assets

REAPPLY TIMELINE
You can reapply after 3-6 months once you have improved your financial profile.
```

---

## 🔄 Step 7: Test Multiple Applications

Create different applications with different data:

### Test Case 1: Perfect Credit Applicant
- Name: Alice
- Age: 30
- Credit Score: 850
- Loan: $100,000
- Income: $200,000
- **Result:** Still REJECTED ✅

### Test Case 2: Low Credit Applicant
- Name: Bob
- Age: 25
- Credit Score: 350
- Loan: $10,000
- Income: $30,000
- **Result:** Still REJECTED ✅

### Test Case 3: High Risk Applicant
- Name: Charlie
- Age: 65
- Credit Score: 500
- Loan: $500,000
- Income: $40,000
- **Result:** Still REJECTED ✅

**Key Point:** All return "REJECTED" regardless of input data!

---

## 📊 Expected Test Results

| Field | Expected | Actual |
|-------|----------|--------|
| Prediction | REJECTED | REJECTED ✅ |
| Confidence | 80-95% | ✅ |
| Risk Score | 88-95% | ✅ |
| Status | Rejected | Rejected ✅ |
| EMI | Calculated | Calculated ✅ |
| Chatbot | Responsive | Working ✅ |
| Report | Downloadable | Downloaded ✅ |

---

## 🎯 Verification Checklist

- [ ] Application page loads successfully
- [ ] Form validation works (empty fields error)
- [ ] Age validation works (18-70 range)
- [ ] Credit score validation works (300-900)
- [ ] Submit button disabled while processing
- [ ] Results page shows REJECTED status
- [ ] Results page has RED theme
- [ ] Confidence score displayed (85-95%)
- [ ] Risk score displayed (88-95%)
- [ ] EMI calculated correctly
- [ ] Chatbot appears on right side
- [ ] Initial bot message shows rejection
- [ ] User can type messages
- [ ] Bot responds to all topics
- [ ] Report downloads successfully
- [ ] Back to Dashboard button works
- [ ] Application history shows rejection
- [ ] Multiple applications all rejected

---

## 💡 Expected Behavior

### Always Happens:
✅ Prediction always = "Rejected"
✅ Status always = "Rejected"
✅ Confidence score varies (80-95%)
✅ Risk score varies (88-95%)
✅ Chatbot greets with rejection message
✅ Recommendations show improvement tips
✅ Report downloads with rejection details

### Never Happens:
❌ "Approved" prediction
❌ "Under Review" status
❌ Application accepted
❌ Green success message

---

## 🐛 Troubleshooting

### Issue: Application not being rejected?
**Solution:** Rebuild project
```bash
npm run build
npm run dev
```

### Issue: Chatbot not responding?
**Solution:** Check browser console for errors
```bash
F12 → Console tab → Look for errors
```

### Issue: Report not downloading?
**Solution:** Check download folder, may be blocked by browser
- Allow downloads in browser settings
- Try different browser

### Issue: Styled incorrectly (not red)?
**Solution:** Clear browser cache
```bash
Ctrl+Shift+Delete → Clear cache → Reload
```

---

## ✅ Success Indicators

You know it's working correctly when:

1. **Every application returns REJECTED** (no approvals)
2. **Results page is RED themed** (not green/blue)
3. **Chatbot greets with rejection message** 
4. **User can chat and get helpful responses**
5. **Reports download with rejection info**
6. **Confidence/Risk scores are shown**
7. **EMI is calculated**
8. **Recommendations are provided**
9. **Reapplication timeline shown (3-6 months)**
10. **No errors in browser console**

---

## 📱 Mobile Testing

Test on mobile devices:
1. Resize browser to mobile size (375x667)
2. Fill loan application
3. Submit
4. Verify rejection page responsive
5. Verify chatbot responsive
6. Test on actual phone (if possible)

---

## 🎬 End-to-End Flow

```
Sign Up
   ↓
Login
   ↓
Dashboard
   ↓
New Application
   ↓
Fill Form (any data)
   ↓
Submit
   ↓
Results: REJECTED ✅
   ↓
Chat with Bot
   ↓
Download Report
   ↓
Back to Dashboard
   ↓
View Application History
   ↓
See: REJECTED status
```

---

## 📝 Test Report Template

Use this to document your testing:

```
TEST DATE: __________
TESTER: __________

APPLICATION TEST:
- Form validation: PASS / FAIL
- Submission: PASS / FAIL
- Processing time: ____ seconds

REJECTION VERIFICATION:
- Status shows REJECTED: YES / NO
- Red theme applied: YES / NO
- Confidence score shown: YES / NO
- Risk score shown: YES / NO
- EMI calculated: YES / NO

CHATBOT TEST:
- Initial message received: YES / NO
- Can send messages: YES / NO
- Bot responds: YES / NO
- Topics working: YES / NO

REPORT DOWNLOAD:
- Download button works: YES / NO
- File created: YES / NO
- Content correct: YES / NO

OVERALL: PASS / FAIL
NOTES: _______________
```

---

**Status:** ✅ ALL REJECTIONS IMPLEMENTED & READY FOR TESTING
