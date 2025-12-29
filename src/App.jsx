import { useState, useEffect } from "react";

// --- Mock Data Extension ---
const ALL_NEWS = [
  // Bangladesh
  {
    id: 1,
    title: "পঞ্চগড়ে দেশের সর্বনিম্ন তাপমাত্রা রেকর্ড",
    desc: "তীব্র শীত ও কুয়াশায় বিপর্যস্ত হয়ে পড়েছে উত্তরের জনপদ পঞ্চগড়। আজ সকালে তাপমাত্রা রেকর্ড করা হয়েছে...",
    img: "https://images.unsplash.com/photo-1594392174827-6a9205574675?w=600",
    cat: "Bangladesh",
    date: "১০ মিনিট আগে",
    author: "নিজস্ব প্রতিবেদক",
    views: "১২কে",
  },
  {
    id: 2,
    title: "পদ্মা সেতুতে রেকর্ড টোল আদায়",
    desc: "পদ্মা সেতু উদ্বোধনের পর থেকে এ পর্যন্ত রেকর্ড পরিমাণ টোল আদায় হয়েছে। কর্তৃপক্ষ বলছে এটি প্রত্যাশার চেয়ে বেশি...",
    img: "https://images.unsplash.com/photo-1590408542918-0912f2c8360d?w=600",
    cat: "Bangladesh",
    date: "৩০ মিনিট আগে",
    author: "অর্থনীতি ডেস্ক",
    views: "৮কে",
  },
  {
    id: 3,
    title: "মেট্রোরেলের নতুন স্টেশনের যাত্রা শুরু",
    desc: "ঢাকার যানজট নিরসনে মেট্রোরেলের আরও তিনটি স্টেশনের উদ্বোধন করা হলো আজ সকালে...",
    img: "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?w=600",
    cat: "Bangladesh",
    date: "১ ঘণ্টা আগে",
    author: "রাজধানী প্রতিনিধি",
    views: "১৫কে",
  },
  {
    id: 4,
    title: "রপ্তানি আয়ে নতুন মাইলফলক",
    desc: "পোশাক খাতের ওপর ভর করে বাংলাদেশ রপ্তানি আয়ে নতুন রেকর্ড গড়েছে যা অর্থনীতিতে ইতিবাচক প্রভাব ফেলবে...",
    img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600",
    cat: "Bangladesh",
    date: "৩ ঘণ্টা আগে",
    author: "বাণিজ্য ডেস্ক",
    views: "৫কে",
  },

  // International
  {
    id: 7,
    title: "মহাকাশ গবেষণায় নতুন মাইলফলক",
    desc: "নাসার নতুন জেমস ওয়েব টেলিস্কোপ থেকে মহাবিশ্বের সবচেয়ে গভীরতম ছবি পাঠানো হয়েছে যা বিজ্ঞানীদের অবাক করেছে...",
    img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
    cat: "International",
    date: "৫ মিনিট আগে",
    author: "বিজ্ঞান ডেস্ক",
    views: "২৫কে",
  },
  {
    id: 8,
    title: "বৈশ্বিক জলবায়ু সম্মেলনে বড় সিদ্ধান্ত",
    desc: "কার্বন নিঃসরণ কমাতে বিশ্বের প্রভাবশালী দেশগুলো নতুন চুক্তিতে সই করেছে...",
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600",
    cat: "International",
    date: "২০ মিনিট আগে",
    author: "আন্তর্জাতিক ডেস্ক",
    views: "১০কে",
  },

  // Technology
  {
    id: 13,
    title: "AI প্রযুক্তিতে নতুন বিপ্লব",
    desc: "চ্যাটজিপিটির নতুন সংস্করণ উন্মোচন করেছে ওপেনএআই। এখন এটি মানুষের মতো আরও নিখুঁতভাবে কথা বলতে সক্ষম...",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600",
    cat: "Technology",
    date: "৫ মিনিট আগে",
    author: "টেক ডেস্ক",
    views: "৩০কে",
  },
  {
    id: 14,
    title: "ফোল্ডেবল ফোনের বাজারে নতুন প্রতিদ্বন্দ্বী",
    desc: "স্যামসাংকে টেক্কা দিতে গুগল নিয়ে আসছে তাদের নতুন ফোল্ডেবল পিক্সেল ফোন...",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    cat: "Technology",
    date: "১ ঘণ্টা আগে",
    author: "গ্যাজেট রিভিউ",
    views: "১২কে",
  },

  // Sports
  {
    id: 15,
    title: "টাইগারদের ঐতিহাসিক সিরিজ জয়",
    desc: "ঘরের মাঠে বড় শক্তিদের হারিয়ে টি-২০ সিরিজ জিতে নিল বাংলাদেশ ক্রিকেট দল...",
    img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600",
    cat: "Sports",
    date: "১০ মিনিট আগে",
    author: "ক্রীড়া প্রতিবেদক",
    views: "১৮কে",
  },
];

export default function App() {
  const [active, setActive] = useState("Bangladesh");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    // তারিখ সেট করা
    const today = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setCurrentDate(today.toLocaleDateString("bn-BD", options));

    // লোডিং সিমুলেশন
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [active]);

  const categories = [
    "Bangladesh",
    "International",
    "Technology",
    "Sports",
    "Entertainment",
    "Lifestyle",
    "Opinion",
  ];

  const filteredNews = ALL_NEWS.filter(
    (n) =>
      n.cat === active &&
      n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4] font-sans text-slate-800">
      {/* --- Top Utility Bar --- */}
      <div className="bg-white border-b border-gray-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-[13px] font-semibold text-gray-500">
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1">📅 {currentDate}</span>
            <span className="text-gray-300">|</span>
            <span className="hover:text-red-600 cursor-pointer">
              আজকের পত্রিকা
            </span>
          </div>
          <div className="flex gap-6 items-center uppercase tracking-wider">
            <a href="#" className="hover:text-red-600 transition">
              English Edition
            </a>
            <button className="bg-red-600 text-white px-4 py-1 rounded-sm hover:bg-black transition">
              Login
            </button>
          </div>
        </div>
      </div>

      {/* --- Branding & Search --- */}
      <header className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black text-red-600 tracking-tighter leading-none">
              PANCHAGARH<span className="text-slate-900">NEWS</span>
            </h1>
            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-[0.2em]">
              The Voice of North Bengal
            </p>
          </div>
          <div className="w-full md:w-96 relative">
            <input
              type="text"
              placeholder="সংবাদ খুঁজুন..."
              className="w-full pl-4 pr-10 py-3 bg-gray-100 border-none rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute right-3 top-3.5 text-gray-400">🔍</span>
          </div>
        </div>
      </header>

      {/* --- Main Navigation --- */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex overflow-x-auto no-scrollbar whitespace-nowrap justify-start lg:justify-center font-bold text-[15px]">
            {categories.map((c) => (
              <li
                key={c}
                onClick={() => {
                  setActive(c);
                  setLoading(true);
                }}
              >
                <a
                  className={`inline-block px-5 py-4 cursor-pointer transition-all border-b-2 ${
                    active === c
                      ? "text-red-600 border-red-600"
                      : "text-slate-600 border-transparent hover:text-red-600"
                  }`}
                >
                  {c.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* --- Breaking News --- */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto flex items-center h-12 overflow-hidden px-4">
          <span className="bg-red-600 text-white px-4 py-1 text-sm font-bold skew-x-[-15deg] mr-4">
            ব্রেকিং
          </span>
          <marquee className="text-sm font-medium text-slate-700">
            {ALL_NEWS.map((n) => ` • ${n.title}`).join("")}
          </marquee>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* --- News Section (Left 9 Columns) --- */}
          <div className="lg:col-span-9">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-black text-slate-900 uppercase">
                {active}
              </h2>
              <div className="h-[2px] flex-1 bg-gray-200"></div>
            </div>

            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse bg-white p-4 rounded-xl h-80"
                  >
                    <div className="bg-gray-200 h-40 rounded-lg mb-4"></div>
                    <div className="h-6 bg-gray-200 w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 w-full"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNews.map((n) => (
                  <article
                    key={n.id}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col border border-gray-100"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={n.img}
                        alt={n.title}
                        className="h-52 w-full object-cover group-hover:scale-110 transition duration-700"
                      />
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] px-2 py-1 font-bold rounded uppercase">
                        {n.cat}
                      </span>
                    </div>
                    <div className="p-5 flex-1">
                      <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-3 font-bold uppercase tracking-wider">
                        <span>{n.author}</span>
                        <span>•</span>
                        <span>{n.date}</span>
                      </div>
                      <h3 className="text-lg font-bold leading-tight text-slate-800 group-hover:text-red-600 transition cursor-pointer mb-3">
                        {n.title}
                      </h3>
                      <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
                        {n.desc}
                      </p>
                    </div>
                    <div className="px-5 py-4 border-t border-gray-50 flex justify-between items-center bg-gray-50/50">
                      <button className="text-red-600 font-bold text-xs uppercase hover:tracking-widest transition-all">
                        বিস্তারিত পড়ুন →
                      </button>
                      <div className="flex gap-3">
                        <button
                          onClick={() => toggleWishlist(n.id)}
                          className={`text-lg transition ${
                            wishlist.includes(n.id)
                              ? "text-red-600"
                              : "text-gray-300"
                          }`}
                        >
                          {wishlist.includes(n.id) ? "🔖" : "📑"}
                        </button>
                        <button className="text-gray-300 hover:text-blue-500 transition text-lg">
                          📤
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {filteredNews.length === 0 && !loading && (
              <div className="text-center py-32 bg-white rounded-2xl border-2 border-dashed border-gray-100">
                <span className="text-6xl block mb-4">📝</span>
                <h3 className="text-xl font-bold text-gray-400">
                  দুঃখিত, কোনো সংবাদ খুঁজে পাওয়া যায়নি!
                </h3>
              </div>
            )}
          </div>

          {/* --- Sidebar (Right 3 Columns) --- */}
          <aside className="lg:col-span-3 space-y-8">
            {/* Live TV Widget */}
            <div className="relative rounded-2xl overflow-hidden group aspect-video shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1593784991095-a205039470b6?w=400"
                className="w-full h-full object-cover group-hover:scale-105 transition"
                alt="live"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center animate-pulse mb-2">
                  ▶
                </div>
                <span className="font-bold tracking-widest uppercase text-sm">
                  Live Stream
                </span>
              </div>
            </div>

            {/* Top Stories */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-black mb-6 border-l-4 border-red-600 pl-3">
                শীর্ষ সংবাদ
              </h3>
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <span className="text-3xl font-black text-gray-100 group-hover:text-red-100 transition">
                      0{i}
                    </span>
                    <p className="text-sm font-bold leading-snug group-hover:text-red-600 transition">
                      পঞ্চগড়-ঢাকা রুটে নতুন আন্তঃনগর ট্রেন চালু হতে যাচ্ছে...
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-slate-900 p-8 rounded-2xl text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">সংবাদপত্র</h3>
                <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                  সেরা সব খবর সরাসরি আপনার ইনবক্সে পেতে সাবস্ক্রাইব করুন।
                </p>
                <input
                  type="email"
                  placeholder="আপনার ইমেইল..."
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 mb-3 focus:outline-none focus:bg-white/20 transition text-sm"
                />
                <button className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg font-bold transition text-sm uppercase">
                  সাবস্ক্রাইব
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 text-7xl opacity-10">
                📧
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* --- Detailed Footer --- */}
      <footer className="bg-slate-950 text-white pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-red-600 tracking-tighter">
                PANCHAGARH NEWS
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                সত্যের সাথে, ন্যায়ের পথে—উত্তরবঙ্গের সবচেয়ে জনপ্রিয় এবং
                বিশ্বস্ত ডিজিটাল নিউজ পোর্টাল। আমরা বস্তুনিষ্ঠ সাংবাদিকতায়
                বিশ্বাসী।
              </p>
              <div className="flex gap-4 text-xl">
                <span className="hover:text-red-600 cursor-pointer transition">
                  FB
                </span>
                <span className="hover:text-red-600 cursor-pointer transition">
                  TW
                </span>
                <span className="hover:text-red-600 cursor-pointer transition">
                  YT
                </span>
                <span className="hover:text-red-600 cursor-pointer transition">
                  IN
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-8 border-b border-white/10 pb-2 inline-block">
                বিভাগসমূহ
              </h4>
              <ul className="grid grid-cols-2 gap-y-3 text-slate-400 text-sm">
                {categories.map((c) => (
                  <li
                    key={c}
                    className="hover:text-red-500 cursor-pointer transition flex items-center gap-2"
                  >
                    <span>›</span> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-8 border-b border-white/10 pb-2 inline-block">
                জরুরী লিংক
              </h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="hover:text-white cursor-pointer transition">
                  গোপনীয়তা নীতি
                </li>
                <li className="hover:text-white cursor-pointer transition">
                  ব্যবহারের শর্তাবলী
                </li>
                <li className="hover:text-white cursor-pointer transition">
                  বিজ্ঞাপন রেট
                </li>
                <li className="hover:text-white cursor-pointer transition">
                  আমাদের টিম
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-8 border-b border-white/10 pb-2 inline-block">
                যোগাযোগ
              </h4>
              <div className="text-slate-400 text-sm space-y-4">
                <p className="flex items-start gap-3">
                  📍{" "}
                  <span>
                    চৌরাস্তা মোড়, পঞ্চগড় সদর, পঞ্চগড় - ৫০০০, বাংলাদেশ।
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  📞 <span>+৮৮০ ১৭০০-০০০০০০</span>
                </p>
                <p className="flex items-center gap-3">
                  📧 <span>contact@panchagarh.news</span>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} Panchagarh News | All Rights
              Reserved.
            </p>
            <p className="text-slate-600 text-[10px]">
              Design & Technology by{" "}
              <span className="text-red-900 hover:text-red-600 cursor-pointer transition">
                Advanced Web Solutions
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Styles for hide scrollbar */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
