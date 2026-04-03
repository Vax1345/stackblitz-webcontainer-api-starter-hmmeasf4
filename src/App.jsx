import React, { useState } from 'react';
import { MessageCircle, ArrowRight, Brain, Calendar, User, Send, PenTool } from 'lucide-react';

const initialPosts = [
  {
    id: 1,
    title: 'למה אנחנו דוחים הכל לרגע האחרון (ואיך הפקק באיילון קשור לזה)',
    date: '3 באפריל, 2026',
    author: 'אלמוג',
    excerpt: 'מכירים את זה שיש משימה חשובה אבל פתאום דחוף לכם לסדר את הארון? בואו נדבר על פרוקרסטינציה.',
    content: `מכירים את זה? יש לך מצגת חשובה להכין לעבודה. הדד-ליין הוא ביום שלישי. מה אתה עושה ביום ראשון בערב? רואה פרק חמישי ברצף של סדרה בנטפליקס, מסדר את המגירה של הכבלים (שלא פתחת מ-2018), ומשכנע את עצמך ש"אני עובד הכי טוב תחת לחץ".

אז מה בעצם קורה לנו פה? המוח שלנו מחווט להעדיף תגמול מיידי על פני תגמול עתידי. כשאנחנו חושבים על המצגת, מרכז הפחד והלחץ במוח מזהה איום – כי המשימה דורשת מאמץ ועלולה להוביל לביקורת. הפתרון של המוח? לברוח לפעולה שנותנת שחרור דופמין מיידי, כמו סידור חדר קל או צפייה בטלוויזיה. זה לא שאנחנו עצלנים, אנחנו פשוט מנסים לווסת רגשות שליליים של חרדה מהמשימה.

תכלס, ליום ראשון בבוקר:
מפרקים את האיום. אל תכתבו ביומן "להכין מצגת". תכתבו "לפתוח מסמך ולכתוב רק את הכותרת". תגידו למוח שלכם: "אנחנו עובדים על זה רק 5 דקות ואז מפסיקים". ברגע שמתחילים, החיכוך יורד והרבה יותר קל להמשיך. אה, ושימו את הטלפון בחדר אחר!`,
    comments: [
      { id: 1, name: 'דנה', text: 'בול אני. המגירה של הכבלים מסודרת למשעי כרגע.', date: '3 באפריל, 2026' }
    ]
  },
  {
    id: 2,
    title: 'תסמונת המתחזה בישיבת צוות: למה נדמה שכולם יודעים יותר?',
    date: '28 במרץ, 2026',
    author: 'אלמוג',
    excerpt: 'יושבים בישיבה, כולם זורקים מונחים באנגלית ורק אתם מרגישים שעוד שנייה עולים עליכם. מה קורה שם?',
    content: `ישיבת צוות שבועית. המנכ"ל מדבר על יעדים, מישהו זורק מושגים שאין לך מושג מה הם אומרים, והקולגה לידך מהנהן בביטחון. אתה יושב שם, מכווץ, ובטוח שעוד שנייה כולם מבינים שעשו טעות כשגייסו אותך ושהכל היה מזל עד עכשיו.

ברוכים הבאים ל"תסמונת המתחזה" משולבת עם "אפקט הזרקור". המוח שלנו נוטה להתמקד בחסרונות של עצמנו ולהשוות אותם ל"חלון הראווה" של אחרים. אנחנו מניחים שאם מישהו מדבר בביטחון, הוא יודע הכל, בעוד שאנחנו מודעים רק לספקות הפנימיים שלנו. בנוסף, המוח סורק את הסביבה לאיומים חברתיים, מה שמגביר את החרדה.

השורה התחתונה:
כולם מחרטטים ברמה כזו או אחרת. ביום ראשון הקרוב, לפני הישיבה, תכתבו לעצמכם על פתק 2 דברים שאתם טובים בהם. במהלך הישיבה, נסו לשאול שאלה אחת פשוטה במקום להנהן באוויר. ברגע ששואלים, מבינים שחצי חדר גם לא הבין את המושג שהרגע נזרק לאוויר.`,
    comments: []
  }
];

export default function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [activePostId, setActivePostId] = useState(null);
  const [isWritingMode, setIsWritingMode] = useState(false);

  const activePost = posts.find(p => p.id === activePostId);

  const handleAddComment = (postId, newComment) => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, { id: Date.now(), ...newComment, date: 'ממש עכשיו' }]
        };
      }
      return post;
    });
    setPosts(updatedPosts);
  };

  const handleAddPost = (newPost) => {
    const post = {
      id: Date.now(),
      ...newPost,
      date: 'היום',
      author: 'הכותב',
      comments: []
    };
    setPosts([post, ...posts]);
    setIsWritingMode(false);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 font-sans text-slate-800">

      <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => { setActivePostId(null); setIsWritingMode(false); }}
          >
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Brain size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 leading-none">תכלס בראש</h1>
              <p className="text-sm text-slate-500 mt-1">המחשבות שלכם, על הכתב</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <button
              onClick={() => { setActivePostId(null); setIsWritingMode(true); }}
              className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
            >
              <PenTool size={16} />
              <span className="hidden sm:inline">פוסט חדש</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {isWritingMode ? (
          <NewPostEditor onSave={handleAddPost} onCancel={() => setIsWritingMode(false)} />
        ) : !activePostId ? (
          <BlogFeed posts={posts} onPostClick={setActivePostId} />
        ) : (
          <SinglePost post={activePost} onBack={() => setActivePostId(null)} onAddComment={handleAddComment} />
        )}
      </main>

    </div>
  );
}

function NewPostEditor({ onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    onSave({ title, excerpt, content });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-slate-900">כתיבת פוסט חדש</h2>
        <button onClick={onCancel} className="text-slate-500 hover:text-slate-800">ביטול</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">כותרת הפוסט</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 text-lg border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="למשל: למה אנחנו תמיד מחפשים צרות (ואיך יוצאים מזה)"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">תקציר (יופיע בעמוד הראשי)</label>
          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="משפט או שניים שיגרמו לאנשים לרצות לקרוא..."
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">תוכן הפוסט (טקסט חופשי)</label>
          <div className="border border-slate-300 rounded-xl focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 overflow-hidden bg-slate-50">
            <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex items-center gap-3 text-slate-500 text-sm">
              <span className="font-bold cursor-pointer hover:text-slate-800">B</span>
              <span className="italic cursor-pointer hover:text-slate-800">I</span>
              <span className="underline cursor-pointer hover:text-slate-800">U</span>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="12"
              className="w-full px-4 py-4 bg-transparent outline-none resize-y leading-relaxed text-slate-800"
              placeholder="זה המקום לחפור. מה קרה? מה המוח עשה לנו? ומה תכלס קורה ביום ראשון..."
            ></textarea>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={!title.trim() || !content.trim()}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            <Send size={18} className="rotate-180" />
            פרסם פוסט
          </button>
        </div>
      </form>
    </div>
  );
}

function BlogFeed({ posts, onPostClick }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="grid gap-6">
        {posts.map((post) => (
          <article
            key={post.id}
            onClick={() => onPostClick(post.id)}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1"
          >
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
              <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
              {post.title}
            </h3>
            {post.excerpt && (
              <p className="text-slate-600 mb-4 leading-relaxed">
                {post.excerpt}
              </p>
            )}
            <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-slate-50">
              <span className="text-blue-600 font-medium flex items-center gap-1">
                קראו עוד <ArrowRight size={16} className="rotate-180" />
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <MessageCircle size={14} /> {post.comments.length}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SinglePost({ post, onBack, onAddComment }) {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 transition-colors"
      >
        <ArrowRight size={18} />
        חזרה
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 md:p-12">
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-slate-500 border-b border-slate-100 pb-6">
              <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
              <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
            </div>
          </header>

          <div className="text-lg leading-relaxed text-slate-800 space-y-6">
            {post.content.split('\n').map((paragraph, index) => {
              if (!paragraph.trim()) return <div key={index} className="h-4"></div>;
              const isShort = paragraph.length < 50 && !paragraph.includes('.');
              if (isShort) {
                 return <h3 key={index} className="text-xl font-bold text-slate-900 mt-8 mb-2">{paragraph}</h3>
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>
        </div>
      </div>

      <CommentSection comments={post.comments} postId={post.id} onAddComment={onAddComment} />
    </article>
  );
}

function CommentSection({ comments, postId, onAddComment }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    onAddComment(postId, { name, text });
    setName('');
    setText('');
  };

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <MessageCircle className="text-blue-600" />
        תגובות ({comments.length})
      </h3>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
        <div className="mb-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="שם או כינוי"
          />
        </div>
        <div className="mb-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="3"
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            placeholder="מה דעתך?"
          ></textarea>
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={!name.trim() || !text.trim()} className="bg-slate-900 text-white px-6 py-2 rounded-xl hover:bg-slate-800 disabled:opacity-50">
            שליחה
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-slate-900">{comment.name}</span>
              <span className="text-xs text-slate-400">{comment.date}</span>
            </div>
            <p className="text-slate-700">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
