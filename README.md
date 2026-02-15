<div align="center">
<img width="1200" height="475" alt="MarkupGenius Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# 🚀 MarkupGenius
### Convert Anything to Perfect Markdown with Gemini AI
</div>

---

## 📖 Overview
**MarkupGenius** is a powerful, AI-driven utility that transforms plain text or website URLs into clean, semantic, and well-structured Markdown. Leveraging the speed and intelligence of the Gemini API, it supports multiple conversion styles tailored for different needs—from blog posts to technical documentation.

## ✨ Key Features
- **🌐 URL to Markdown:** Extract main content from any website while stripping away noise like headers, footers, and ads.
- **⚡ Multiple Styles:** Choose from various conversion formats:
  - **Standard:** Clean Markdown conversion.
  - **Blog Post:** Engaging structure with summaries and key takeaways.
  - **Documentation:** Technical precision with clear headers and code blocks.
  - **Summary:** Concise, high-level bullet points.
  - **Tables:** Data-centric conversion focusing on Markdown tables.
  - **Tweet Thread:** Content broken down into social-ready segments.
- **🧠 Powered by Gemini:** Uses `gemini-3-flash-preview` for lightning-fast and intelligent processing.
- **🎨 Modern UI:** Sleek, responsive interface with real-time Markdown preview.

## 🛠️ Tech Stack
- **Frontend:** React + TypeScript + Vite
- **AI Integration:** Google Generative AI SDK (@google/genai)
- **Icons:** Lucide-React
- **Markdown Handling:** React-Markdown

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- A [Gemini API Key](https://aistudio.google.com/app/apikey) from Google AI Studio.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vinayanand3/markupgenius.git
   cd markupgenius
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

### Running Locally
To start the development server:
```bash
npm run dev
```
By default, the app will be available at `http://localhost:3000`.

## 📖 How to Use
1. **Input Content:** Paste plain text or enter a URL in the provided input field.
2. **Select Style:** Use the dropdown to choose your desired Markdown format.
3. **Convert:** Click the "Convert to Markdown" button.
4. **Preview & Copy:** View the rendered Markdown in the preview pane and copy it directly to your clipboard.

## 🤝 Contributing
Contributions are welcome! If you have suggestions for new conversion styles or improvements to the extraction logic, feel free to open an issue or submit a pull request.

## 📄 License
This project is licensed under the MIT License.
