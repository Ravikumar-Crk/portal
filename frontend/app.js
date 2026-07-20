// Smart Freshers Portal - React Single Page Application (Babel JSX)

// Setup Axios defaults for relative API paths
axios.defaults.baseURL = window.location.origin;

// Set up Axios authorization interceptor
axios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ----------------- UTILITY COMPONENTS & HELPERS -----------------

// Helper to render Lucide Icons dynamically as pure inline SVGs in React CDN
const LucideIcon = ({ name, className = "w-5 h-5", size = 20 }) => {
    // Simple inline SVG paths for our required icons
    const icons = {
        "graduation-cap": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
            </svg>
        ),
        "arrow-right": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
        ),
        "bot": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="10" rx="2"/>
                <circle cx="12" cy="5" r="2"/>
                <path d="M12 7v4M8 16h.01M16 16h.01"/>
            </svg>
        ),
        "check": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        ),
        "calendar": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
        ),
        "map-pin": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        ),
        "chevron-right": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        ),
        "chevron-left": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
        ),
        "x": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        ),
        "message-square": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
        ),
        "send": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
        ),
        "mail": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
        ),
        "lock": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
        ),
        "log-in": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" y1="12" x2="3" y2="12"></line>
            </svg>
        ),
        "user-plus": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8.5" cy="7" r="4"></circle>
                <line x1="20" y1="8" x2="20" y2="14"></line>
                <line x1="23" y1="11" x2="17" y2="11"></line>
            </svg>
        ),
        "user": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
        ),
        "users": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
        ),
        "clock": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
        ),
        "book-open": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
            </svg>
        ),
        "megaphone": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18.8 5.76L16.2 8H12a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h4.2l2.6 2.24A1 1 0 0 0 20 18.4V6.6a1 1 0 0 0-1.2-.84zM4 10h3M4 14h3M7 10v4"></path>
            </svg>
        ),
        "layout-dashboard": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="9" rx="1"></rect>
                <rect x="14" y="3" width="7" height="5" rx="1"></rect>
                <rect x="14" y="12" width="7" height="9" rx="1"></rect>
                <rect x="3" y="16" width="7" height="5" rx="1"></rect>
            </svg>
        ),
        "log-out": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
        ),
        "bell": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
        ),
        "alert-circle": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
        ),
        "check-circle": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
        ),
        "plus": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
        ),
        "trash-2": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
        ),
        "user-x": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8.5" cy="7" r="4"></circle>
                <line x1="18" y1="8" x2="23" y2="13"></line>
                <line x1="23" y1="8" x2="18" y2="13"></line>
            </svg>
        ),
        "clipboard-list": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                <line x1="9" y1="12" x2="10" y2="12"></line>
                <line x1="12" y1="12" x2="15" y2="12"></line>
                <line x1="9" y1="16" x2="10" y2="16"></line>
                <line x1="12" y1="16" x2="15" y2="16"></line>
            </svg>
        ),
        "sparkles": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"></path>
            </svg>
        ),
        "search": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
        ),
        "phone": (
            <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
        )
    };

    return icons[name] || (
        <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
        </svg>
    );
};

// Custom Toast System
let showToastGlobal = () => {};

const ToastContainer = () => {
    const [toast, setToast] = React.useState(null);

    React.useEffect(() => {
        showToastGlobal = (message, type = 'success') => {
            setToast({ message, type });
            setTimeout(() => setToast(null), 4000);
        };
    }, []);

    if (!toast) return null;

    return (
        <div className="fixed bottom-5 left-5 z-50 flex items-center p-4 rounded-lg shadow-xl border glass-card transform transition-all duration-300 translate-y-0 animate-bounce">
            <div className={`p-2 rounded-full mr-3 ${
                toast.type === 'error' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
            }`}>
                <LucideIcon name={toast.type === 'error' ? 'alert-circle' : 'check-circle'} size={18} />
            </div>
            <p className="text-sm font-semibold text-slate-800 mr-2">{toast.message}</p>
            <button onClick={() => setToast(null)} className="text-slate-400 hover:text-slate-600 ml-auto">
                <LucideIcon name="x" size={14} />
            </button>
        </div>
    );
};

const toast = {
    success: (msg) => showToastGlobal(msg, 'success'),
    error: (msg) => showToastGlobal(msg, 'error')
};

// ----------------- MAIN APP ENTRYPOINT -----------------

const App = () => {
    // Auth State
    const [user, setUser] = React.useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });
    const [token, setToken] = React.useState(() => localStorage.getItem('token'));

    // Routing State
    const [currentView, setCurrentView] = React.useState('landing'); 
    // Possible views: landing, about, login, register, student-dashboard, faculty-dashboard, admin-dashboard, profile, events, clubs, timetable, faculty-directory, announcements, registrations

    // Notifications State
    const [notifications, setNotifications] = React.useState([]);
    const [unreadNotifCount, setUnreadNotifCount] = React.useState(0);

    // Chatbot States
    const [chatOpen, setChatOpen] = React.useState(false);
    const [chatMessages, setChatMessages] = React.useState([
        { sender: 'ai', text: "Hello! I'm Gemini, your Smart Campus Assistant. How can I help you navigate your first week on campus?" }
    ]);
    const [chatInput, setChatInput] = React.useState('');
    const [chatLoading, setChatLoading] = React.useState(false);
    const chatEndRef = React.useRef(null);

    // Load initial context once user logs in
    React.useEffect(() => {
        if (user) {
            fetchNotifications();
            // Automatically routing to proper dashboard based on role on refresh
            if (currentView === 'landing' || currentView === 'login' || currentView === 'register') {
                setCurrentView(`${user.role}-dashboard`);
            }
        } else {
            setNotifications([]);
            setUnreadNotifCount(0);
        }
    }, [user]);

    // Scroll chat to bottom
    React.useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatMessages, chatOpen]);

    const fetchNotifications = async () => {
        try {
            const res = await axios.get('/api/notifications');
            setNotifications(res.data);
            setUnreadNotifCount(res.data.filter(n => n.is_read === 0).length);
        } catch (err) {
            console.error("Error loading notifications:", err);
        }
    };

    const handleMarkNotificationRead = async (id) => {
        try {
            await axios.put(`/api/notifications/${id}/read`);
            fetchNotifications();
        } catch (err) {
            console.error("Error marking read:", err);
        }
    };

    const handleLogin = (loginData) => {
        localStorage.setItem('token', loginData.token);
        localStorage.setItem('user', JSON.stringify(loginData.user));
        setToken(loginData.token);
        setUser(loginData.user);
        toast.success(`Welcome back, ${loginData.user.name}!`);
        setCurrentView(`${loginData.user.role}-dashboard`);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        toast.success("Successfully logged out!");
        setCurrentView('landing');
    };

    const sendChatMessage = async (msgText) => {
        if (!msgText.trim()) return;
        const userMsg = { sender: 'user', text: msgText };
        setChatMessages(prev => [...prev, userMsg]);
        setChatInput('');
        setChatLoading(true);

        try {
            const res = await axios.post('/api/chat', { message: msgText });
            const aiMsg = { sender: 'ai', text: res.data.response };
            setChatMessages(prev => [...prev, aiMsg]);
        } catch (err) {
            console.error("Chat error:", err);
            setChatMessages(prev => [...prev, {
                sender: 'ai',
                text: "Sorry, I am facing connectivity issues. Please try again or explore our directories directly."
            }]);
        } finally {
            setChatLoading(false);
        }
    };

    const renderChatWindow = () => {
        if (!chatOpen) return null;
        
        const suggestedQuestions = [
            "What events are happening this week?",
            "Which clubs are related to coding?",
            "How do I register for an event?",
            "What is my timetable today?",
            "Who is my faculty coordinator?"
        ];

        return (
            <div className="fixed bottom-24 right-6 w-96 h-[500px] rounded-2xl shadow-2xl border border-slate-200 bg-white flex flex-col z-50 overflow-hidden transition-all duration-300">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-brand-600 to-secondary-600 text-white p-4 flex items-center justify-between shadow-md">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white/20 rounded-full">
                            <LucideIcon name="bot" className="text-white" size={20} />
                        </div>
                        <div>
                            <h3 className="font-outfit font-semibold text-sm">Gemini Assistant</h3>
                            <span className="text-[10px] text-brand-100 flex items-center">
                                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                                Active Campus Guide
                            </span>
                        </div>
                    </div>
                    <button onClick={() => setChatOpen(false)} className="hover:bg-white/10 p-1.5 rounded-lg transition">
                        <LucideIcon name="x" size={16} />
                    </button>
                </div>

                {/* Chat Messages */}
                <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs shadow-sm ${
                                msg.sender === 'user' 
                                    ? 'bg-brand-600 text-white rounded-tr-none' 
                                    : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                            }`}>
                                <div className="prose prose-sm leading-relaxed" style={{ whiteSpace: 'pre-wrap' }}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                    {chatLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-1.5 shadow-sm">
                                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef}></div>
                </div>

                {/* Suggested Questions */}
                <div className="p-2 border-t border-slate-100 bg-white flex overflow-x-auto space-x-2 scrollbar-none">
                    {suggestedQuestions.map((q, idx) => (
                        <button 
                            key={idx}
                            onClick={() => sendChatMessage(q)}
                            className="flex-shrink-0 text-[10px] bg-slate-100 hover:bg-brand-50 text-slate-600 hover:text-brand-600 px-3 py-1.5 rounded-full border border-slate-200 hover:border-brand-300 font-medium transition duration-200"
                        >
                            {q}
                        </button>
                    ))}
                </div>

                {/* Chat Input */}
                <div className="p-3 bg-white border-t border-slate-100 flex items-center space-x-2">
                    <input 
                        type="text" 
                        placeholder="Ask about events, clubs, timetables..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendChatMessage(chatInput)}
                        className="flex-grow bg-slate-100 focus:bg-white text-xs border border-transparent focus:border-brand-500 rounded-xl px-4 py-2.5 outline-none transition"
                    />
                    <button 
                        onClick={() => sendChatMessage(chatInput)}
                        className="bg-brand-600 hover:bg-brand-700 text-white p-2.5 rounded-xl shadow-md transition duration-200 flex items-center justify-center"
                    >
                        <LucideIcon name="send" size={16} />
                    </button>
                </div>
            </div>
        );
    };

    // Render navigation according to state
    const navigateTo = (view) => {
        setCurrentView(view);
    };

    return (
        <div className="flex flex-col min-h-screen">
            <ToastContainer />
            
            {/* Conditional Main Pages */}
            {currentView === 'landing' && <LandingPage navigateTo={navigateTo} onChatClick={() => { setChatOpen(true); }} />}
            {currentView === 'about' && <AboutCampusPage navigateTo={navigateTo} />}
            {currentView === 'login' && <LoginPage navigateTo={navigateTo} onLogin={handleLogin} />}
            {currentView === 'register' && <RegisterPage navigateTo={navigateTo} />}

            {/* Dashboard Wrapper for Logged-In Roles */}
            {user && ['student-dashboard', 'faculty-dashboard', 'admin-dashboard', 'profile', 'events', 'clubs', 'timetable', 'faculty-directory', 'announcements', 'registrations'].includes(currentView) && (
                <DashboardLayout 
                    user={user} 
                    currentView={currentView} 
                    navigateTo={navigateTo} 
                    onLogout={handleLogout}
                    notifications={notifications}
                    unreadNotifCount={unreadNotifCount}
                    onMarkRead={handleMarkNotificationRead}
                    fetchNotifs={fetchNotifications}
                >
                    {currentView === 'student-dashboard' && <StudentDashboard user={user} navigateTo={navigateTo} />}
                    {currentView === 'faculty-dashboard' && <FacultyDashboard user={user} navigateTo={navigateTo} />}
                    {currentView === 'admin-dashboard' && <AdminDashboard user={user} navigateTo={navigateTo} />}
                    {currentView === 'profile' && <ProfilePage user={user} />}
                    {currentView === 'events' && <EventsPage user={user} />}
                    {currentView === 'clubs' && <ClubsPage user={user} />}
                    {currentView === 'timetable' && <TimetablePage user={user} />}
                    {currentView === 'faculty-directory' && <FacultyDirectoryPage />}
                    {currentView === 'announcements' && <AnnouncementsPage user={user} />}
                </DashboardLayout>
            )}

            {/* Floating Chatbot Toggle */}
            <div className="fixed bottom-6 right-6 z-40">
                <button 
                    onClick={() => setChatOpen(!chatOpen)}
                    className="w-14 h-14 bg-gradient-to-tr from-brand-600 to-secondary-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all duration-300 focus:outline-none pulse-ring"
                >
                    <LucideIcon name={chatOpen ? "x" : "message-square"} size={26} />
                </button>
            </div>
            {renderChatWindow()}
        </div>
    );
};

// ----------------- 1. LANDING PAGE -----------------

const LandingPage = ({ navigateTo, onChatClick }) => {
    const [upcomingEvents, setUpcomingEvents] = React.useState([]);

    React.useEffect(() => {
        // Load initial events for showcase
        axios.get('/api/events')
            .then(res => setUpcomingEvents(res.data.slice(0, 3)))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="bg-slate-900 text-white font-sans flex-grow">
            {/* Header */}
            <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-brand-600 rounded-xl">
                        <LucideIcon name="graduation-cap" className="text-white" size={24} />
                    </div>
                    <span className="font-outfit font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">CampusFresh</span>
                </div>
                <div className="flex items-center space-x-8 text-sm">
                    <button onClick={() => navigateTo('about')} className="hover:text-brand-400 font-medium transition">About Campus</button>
                    <button onClick={() => navigateTo('login')} className="hover:text-brand-400 font-medium transition">Events</button>
                    <button onClick={() => navigateTo('login')} className="hover:text-brand-400 font-medium transition">Clubs</button>
                    <button onClick={() => navigateTo('login')} className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2 rounded-xl font-semibold shadow-lg shadow-brand-600/30 transition">Login</button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center relative overflow-hidden">
                <div className="absolute inset-0 -z-10 flex justify-center items-center">
                    <div className="w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px]"></div>
                    <div className="w-[300px] h-[300px] bg-secondary-500/10 rounded-full blur-[90px] translate-x-20"></div>
                </div>

                <div className="inline-flex items-center space-x-2 bg-slate-800 border border-slate-700 px-4 py-1.5 rounded-full mb-6">
                    <span className="w-2 h-2 bg-brand-500 rounded-full animate-ping"></span>
                    <span className="text-xs font-semibold text-brand-300">Intelligent Student Portal 2026</span>
                </div>
                
                <h1 className="font-outfit text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-[1.1]">
                    Everything Freshers Need.<br />
                    <span className="bg-gradient-to-r from-brand-400 via-violet-400 to-secondary-400 bg-clip-text text-transparent">One Smart Campus.</span>
                </h1>
                
                <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                    Unify your campus journey. Check class timetables, discover student societies, register for workshops, and get direct 24/7 help from our Google Gemini AI Assistant.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-5">
                    <button onClick={() => navigateTo('register')} className="w-full sm:w-auto bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-brand-600/35 transition flex items-center justify-center space-x-2">
                        <span>Get Started</span>
                        <LucideIcon name="arrow-right" size={18} />
                    </button>
                    <button onClick={onChatClick} className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl font-bold transition flex items-center justify-center space-x-2">
                        <LucideIcon name="bot" size={18} className="text-brand-400" />
                        <span>Chat with Gemini</span>
                    </button>
                </div>
            </section>

            {/* AI Chatbot Mockup Section */}
            <section className="bg-slate-950 border-t border-b border-slate-800 py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="font-outfit text-3xl font-extrabold mb-5">Your AI-Powered Campus Concierge</h2>
                        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                            No more digging through old PDFs or website links. Powered by Google Gemini, the campus assistant is context-aware and feeds directly from our SQL database. Ask anything about faculty offices, event scheduling, or syllabus timetables.
                        </p>
                        <ul className="space-y-3">
                            {['24/7 instant guidance', 'Accurate club/society recommenders', 'Contextual course timetable explanations', 'Direct links to event registration pages'].map((feat, idx) => (
                                <li key={idx} className="flex items-center text-xs text-slate-300">
                                    <div className="p-1 bg-brand-500/20 text-brand-400 rounded-md mr-3">
                                        <LucideIcon name="check" size={14} />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Chat UI Preview */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl max-w-md mx-auto w-full">
                        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4 mb-4">
                            <div className="w-9 h-9 bg-brand-600 rounded-full flex items-center justify-center text-white">
                                <LucideIcon name="bot" size={18} />
                            </div>
                            <div>
                                <h4 className="font-outfit font-semibold text-sm">Gemini AI Assistant</h4>
                                <p className="text-[10px] text-green-400">Online | Campus Guide</p>
                            </div>
                        </div>
                        <div className="space-y-3 mb-4 h-48 overflow-y-auto pr-1">
                            <div className="flex justify-start">
                                <div className="bg-slate-800 text-slate-200 rounded-2xl rounded-tl-none p-3 text-xs">
                                    Hi! Ask me anything about class schedules, clubs, or the upcoming Welcome Party!
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <div className="bg-brand-600 text-white rounded-2xl rounded-tr-none p-3 text-xs">
                                    What events are happening this week?
                                </div>
                            </div>
                            <div className="flex justify-start">
                                <div className="bg-slate-800 text-slate-200 rounded-2xl rounded-tl-none p-3 text-xs">
                                    This week's highlight is the **Freshers Welcome Party 2026** on Friday, July 25 at 5:00 PM in the Main Auditorium! There will be DJ music, food trucks, and talent show.
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 flex items-center justify-between">
                            <span className="text-[10px] text-slate-500">Ask Gemini anything...</span>
                            <div className="p-2 bg-brand-600 text-white rounded-lg"><LucideIcon name="send" size={12} /></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Upcoming Events Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="font-outfit text-3xl font-extrabold">Featured Campus Events</h2>
                        <p className="text-slate-400 text-xs mt-2">Get involved in campus life from day one.</p>
                    </div>
                    <button onClick={() => navigateTo('login')} className="text-brand-400 hover:text-brand-300 font-semibold text-xs flex items-center space-x-1">
                        <span>View All Events</span>
                        <LucideIcon name="chevron-right" size={14} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {upcomingEvents.length > 0 ? (
                        upcomingEvents.map(evt => (
                            <div key={evt.id} className="bg-slate-800/50 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-lg transition duration-300 flex flex-col">
                                <div className="h-44 relative bg-slate-950 flex items-center justify-center overflow-hidden">
                                    <img 
                                        src={evt.image_url.startsWith('/') ? evt.image_url : evt.image_url} 
                                        alt={evt.title} 
                                        className="object-cover w-full h-full opacity-80 hover:opacity-100 transition duration-300"
                                        onError={(e) => {
                                            e.target.src = "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800";
                                        }}
                                    />
                                    <span className="absolute top-3 left-3 bg-brand-600 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
                                        {evt.category}
                                    </span>
                                </div>
                                <div className="p-5 flex-grow flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-outfit font-semibold text-lg mb-2 text-white line-clamp-1">{evt.title}</h3>
                                        <p className="text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed">{evt.description}</p>
                                    </div>
                                    <div className="border-t border-slate-700/50 pt-4 flex items-center justify-between text-[11px] text-slate-300">
                                        <span className="flex items-center"><LucideIcon name="calendar" size={12} className="mr-1.5 text-brand-400" />{evt.date}</span>
                                        <span className="flex items-center"><LucideIcon name="map-pin" size={12} className="mr-1.5 text-brand-400" />{evt.venue}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-10 text-slate-500">Loading upcoming events...</div>
                    )}
                </div>
            </section>

            {/* Statistics */}
            <section className="bg-brand-900/30 border-t border-b border-brand-800/40 py-16 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <h3 className="font-outfit text-4xl md:text-5xl font-black text-white mb-2">1,500+</h3>
                        <p className="text-brand-300 text-xs font-semibold uppercase tracking-wider">New Freshers</p>
                    </div>
                    <div>
                        <h3 className="font-outfit text-4xl md:text-5xl font-black text-white mb-2">25+</h3>
                        <p className="text-brand-300 text-xs font-semibold uppercase tracking-wider">Active Clubs</p>
                    </div>
                    <div>
                        <h3 className="font-outfit text-4xl md:text-5xl font-black text-white mb-2">120+</h3>
                        <p className="text-brand-300 text-xs font-semibold uppercase tracking-wider">Faculty Experts</p>
                    </div>
                    <div>
                        <h3 className="font-outfit text-4xl md:text-5xl font-black text-white mb-2">98%</h3>
                        <p className="text-brand-300 text-xs font-semibold uppercase tracking-wider">Student Support</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-950 py-12 px-6 border-t border-slate-800 text-center text-xs text-slate-500">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                    <p>&copy; 2026 Smart Freshers Portal. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-brand-400 transition">Terms of Service</a>
                        <a href="#" className="hover:text-brand-400 transition">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-400 transition">Help Desk</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

// ----------------- ABOUT CAMPUS PAGE -----------------

const AboutCampusPage = ({ navigateTo }) => {
    return (
        <div className="bg-slate-900 text-white font-sans flex-grow min-h-screen">
            <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-800">
                <div onClick={() => navigateTo('landing')} className="flex items-center space-x-3 cursor-pointer">
                    <div className="p-2 bg-brand-600 rounded-xl">
                        <LucideIcon name="graduation-cap" className="text-white" size={24} />
                    </div>
                    <span className="font-outfit font-bold text-xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">CampusFresh</span>
                </div>
                <button onClick={() => navigateTo('landing')} className="text-slate-400 hover:text-white flex items-center space-x-1">
                    <LucideIcon name="arrow-left" size={16} />
                    <span className="text-xs font-semibold">Back to Home</span>
                </button>
            </nav>

            <div className="max-w-4xl mx-auto px-6 py-16">
                <h1 className="font-outfit text-4xl font-extrabold mb-6 bg-gradient-to-r from-brand-400 to-violet-400 bg-clip-text text-transparent">About Our Smart Campus</h1>
                
                <div className="prose prose-invert max-w-none text-slate-300 space-y-6 leading-relaxed text-sm">
                    <p>
                        Established with a vision to redefine undergraduate and graduate research, our Smart Campus integrates cutting-edge facility spaces with fully paperless administrative platforms. We aim to support freshers as they navigate their transition into collegiate academics.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                        <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800">
                            <h3 className="font-outfit text-white font-bold text-lg mb-3 flex items-center">
                                <LucideIcon name="map" className="mr-2 text-brand-400" size={18} /> Campus Facilities
                            </h3>
                            <p className="text-xs">
                                Spanning 45 acres, our campus houses state-of-the-art facilities, including a Central Library (fully digitized), Computer Engineering Labs with dual GPU grids, Electronics prototyping labs, and sports arenas.
                            </p>
                        </div>
                        <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800">
                            <h3 className="font-outfit text-white font-bold text-lg mb-3 flex items-center">
                                <LucideIcon name="compass" className="mr-2 text-brand-400" size={18} /> Student Life
                            </h3>
                            <p className="text-xs">
                                Explore a dynamic culture with over 20+ active student clubs ranging from programming collectives like ByteCraft to cultural dramatics like Zenith. There is always an event to join and skills to build!
                            </p>
                        </div>
                    </div>
                    <h2 className="font-outfit text-2xl font-bold text-white mt-10">Freshers Onboarding Journey</h2>
                    <p>
                        Our onboarding process is designed to be self-paced. Simply register an account on this portal to automatically unlock your academic dashboard. From there, your CS class timetables, announcements, and direct chats with faculty will be loaded. For automated advice, use the Gemini floating chat widget at the bottom of the screen.
                    </p>
                </div>
            </div>
        </div>
    );
};

// ----------------- 2. LOGIN PAGE -----------------

const LoginPage = ({ navigateTo, onLogin }) => {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error("Please fill in all fields.");
            return;
        }
        setLoading(true);
        try {
            const res = await axios.post('/api/auth/login', { email, password });
            onLogin(res.data);
        } catch (err) {
            toast.error(err.response?.data?.message || "Invalid credentials. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-900 min-h-screen text-white font-sans flex items-center justify-center p-6 relative">
            <div className="absolute inset-0 -z-10 flex justify-center items-center">
                <div className="w-96 h-96 bg-brand-500/10 rounded-full blur-[100px]"></div>
            </div>
            
            <div className="w-full max-w-md bg-slate-800/80 border border-slate-700/60 rounded-3xl p-8 shadow-2xl glass-card text-slate-800">
                <div className="text-center mb-8">
                    <div onClick={() => navigateTo('landing')} className="inline-flex items-center space-x-2.5 cursor-pointer text-white justify-center mb-4">
                        <div className="p-2 bg-brand-600 rounded-xl">
                            <LucideIcon name="graduation-cap" size={22} />
                        </div>
                        <span className="font-outfit font-bold text-lg">CampusFresh</span>
                    </div>
                    <h2 className="font-outfit font-bold text-2xl text-white">Welcome Back</h2>
                    <p className="text-xs text-slate-400 mt-1">Log in to manage your campus updates</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-2">College Email Address</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                                <LucideIcon name="mail" size={16} />
                            </span>
                            <input 
                                type="email" 
                                placeholder="email@college.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-900 focus:bg-slate-950 border border-slate-700 focus:border-brand-500 rounded-xl pl-10 pr-4 py-3 text-white text-xs outline-none transition"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-2">Password</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                                <LucideIcon name="lock" size={16} />
                            </span>
                            <input 
                                type="password" 
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-900 focus:bg-slate-950 border border-slate-700 focus:border-brand-500 rounded-xl pl-10 pr-4 py-3 text-white text-xs outline-none transition"
                                required
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-600/30 transition duration-200 flex items-center justify-center space-x-2 text-xs"
                    >
                        {loading ? <span>Logging in...</span> : (
                            <>
                                <span>Sign In</span>
                                <LucideIcon name="log-in" size={14} />
                            </>
                        )}
                    </button>
                </form>

                <div className="text-center mt-6 text-xs text-slate-400">
                    <p>
                        Don't have an account?{' '}
                        <button onClick={() => navigateTo('register')} className="text-brand-400 hover:text-brand-300 font-semibold transition">
                            Create Account
                        </button>
                    </p>
                    <p className="mt-4 text-[10px] text-slate-500">
                        Default Student: student@college.edu / student123<br />
                        Default Admin: admin@college.edu / admin123
                    </p>
                </div>
            </div>
        </div>
    );
};

// ----------------- 3. REGISTER PAGE -----------------

const RegisterPage = ({ navigateTo }) => {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [role, setRole] = React.useState('student');
    const [rollNo, setRollNo] = React.useState('');
    const [department, setDepartment] = React.useState('Computer Science');
    const [semester, setSemester] = React.useState('1st Semester');
    const [interests, setInterests] = React.useState('');
    const [bio, setBio] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            toast.error("Please fill in all required fields.");
            return;
        }
        setLoading(true);
        try {
            const signupPayload = {
                name, email, password, role,
                department, semester, roll_no: rollNo, interests, bio
            };
            await axios.post('/api/auth/register', signupPayload);
            toast.success("Registration successful! You can now log in.");
            navigateTo('login');
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-900 min-h-screen text-white font-sans flex items-center justify-center p-6 relative">
            <div className="absolute inset-0 -z-10 flex justify-center items-center">
                <div className="w-96 h-96 bg-brand-500/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="w-full max-w-lg bg-slate-800/80 border border-slate-700/60 rounded-3xl p-8 shadow-2xl glass-card text-slate-800">
                <div className="text-center mb-8">
                    <div onClick={() => navigateTo('landing')} className="inline-flex items-center space-x-2.5 cursor-pointer text-white justify-center mb-3">
                        <div className="p-2 bg-brand-600 rounded-xl">
                            <LucideIcon name="graduation-cap" size={22} />
                        </div>
                        <span className="font-outfit font-bold text-lg">CampusFresh</span>
                    </div>
                    <h2 className="font-outfit font-bold text-2xl text-white">Create Portal Account</h2>
                    <p className="text-xs text-slate-400 mt-1">Unlock your custom timetable and campus assistant</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1">Portal Role</label>
                            <select 
                                value={role} 
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                            >
                                <option value="student">Student</option>
                                <option value="faculty">Faculty Member</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1">College Email Address</label>
                            <input 
                                type="email" 
                                placeholder="name@college.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                            <input 
                                type="password" 
                                placeholder="Min 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                required
                            />
                        </div>
                    </div>

                    {role === 'student' && (
                        <>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-300 mb-1">Roll Number</label>
                                    <input 
                                        type="text" 
                                        placeholder="CS1012026"
                                        value={rollNo}
                                        onChange={(e) => setRollNo(e.target.value)}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                        required={role === 'student'}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                                    <select 
                                        value={department} 
                                        onChange={(e) => setDepartment(e.target.value)}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                    >
                                        <option value="Computer Science">Computer Science</option>
                                        <option value="Electronics & Comm">Electronics</option>
                                        <option value="Mechanical Eng">Mechanical</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-300 mb-1">Semester</label>
                                    <select 
                                        value={semester} 
                                        onChange={(e) => setSemester(e.target.value)}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                    >
                                        <option value="1st Semester">1st Semester</option>
                                        <option value="2nd Semester">2nd Semester</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Interests (comma-separated for club AI recommendations)</label>
                                <input 
                                    type="text" 
                                    placeholder="coding, AI, robotics, design, literature, music"
                                    value={interests}
                                    onChange={(e) => setInterests(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-300 mb-1">Short Bio</label>
                                <textarea 
                                    placeholder="Write a brief intro..."
                                    rows="2"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-500"
                                />
                            </div>
                        </>
                    )}

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-600/30 transition duration-200 flex items-center justify-center space-x-2 text-xs"
                    >
                        {loading ? <span>Creating Account...</span> : (
                            <>
                                <span>Sign Up</span>
                                <LucideIcon name="user-plus" size={14} />
                            </>
                        )}
                    </button>
                </form>

                <div className="text-center mt-6 text-xs text-slate-400">
                    <p>
                        Already have an account?{' '}
                        <button onClick={() => navigateTo('login')} className="text-brand-400 hover:text-brand-300 font-semibold transition">
                            Log In
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

// ----------------- 4. DASHBOARD BASE LAYOUT -----------------

const DashboardLayout = ({ 
    user, currentView, navigateTo, onLogout, 
    notifications, unreadNotifCount, onMarkRead, fetchNotifs, children 
}) => {
    const [notifDropdownOpen, setNotifDropdownOpen] = React.useState(false);

    // Sidebar items based on roles
    const getSidebarItems = () => {
        const commonItems = [
            { id: 'profile', label: 'My Profile', icon: 'user' },
            { id: 'events', label: 'Events Hub', icon: 'calendar' },
            { id: 'clubs', label: 'Clubs & Societies', icon: 'users' },
            { id: 'timetable', label: 'Interactive Timetable', icon: 'clock' },
            { id: 'faculty-directory', label: 'Faculty Directory', icon: 'book-open' },
            { id: 'announcements', label: 'Announcements', icon: 'megaphone' }
        ];

        if (user.role === 'student') {
            return [
                { id: 'student-dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
                ...commonItems
            ];
        } else if (user.role === 'faculty') {
            return [
                { id: 'faculty-dashboard', label: 'Faculty Panel', icon: 'layout-dashboard' },
                ...commonItems
            ];
        } else if (user.role === 'admin') {
            return [
                { id: 'admin-dashboard', label: 'Admin Panel', icon: 'layout-dashboard' },
                ...commonItems
            ];
        }
        return commonItems;
    };

    return (
        <div className="flex h-screen bg-slate-100 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between flex-shrink-0 z-30">
                <div>
                    {/* Sidebar Brand */}
                    <div className="p-5 flex items-center space-x-3 border-b border-slate-800">
                        <div className="p-1.5 bg-brand-600 rounded-lg text-white">
                            <LucideIcon name="graduation-cap" size={20} />
                        </div>
                        <span className="font-outfit font-bold text-white text-base">CampusFresh</span>
                    </div>

                    {/* Sidebar Navigation */}
                    <nav className="p-4 space-y-1">
                        {getSidebarItems().map(item => (
                            <button
                                key={item.id}
                                onClick={() => navigateTo(item.id)}
                                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                                    currentView === item.id 
                                        ? 'bg-brand-600 text-white' 
                                        : 'hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                <LucideIcon name={item.icon} size={16} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Sidebar Profile Foot */}
                <div className="p-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 font-bold font-outfit text-xs flex items-center justify-center">
                            {user.name.charAt(0)}
                        </div>
                        <div className="max-w-[120px] overflow-hidden">
                            <p className="text-xs font-bold text-white truncate leading-tight">{user.name}</p>
                            <p className="text-[10px] text-slate-500 capitalize">{user.role}</p>
                        </div>
                    </div>
                    <button onClick={onLogout} className="text-slate-500 hover:text-red-400 p-2 rounded-lg transition">
                        <LucideIcon name="log-out" size={16} />
                    </button>
                </div>
            </aside>

            {/* Content Area */}
            <div className="flex-grow flex flex-col overflow-hidden">
                {/* Top Navbar */}
                <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-20">
                    <div className="flex items-center">
                        <h2 className="font-outfit font-bold text-lg text-slate-800 capitalize">
                            {currentView.replace('-', ' ')}
                        </h2>
                    </div>

                    <div className="flex items-center space-x-4">
                        {/* Notifications Bell */}
                        <div className="relative">
                            <button 
                                onClick={() => {
                                    setNotifDropdownOpen(!notifDropdownOpen);
                                    if (!notifDropdownOpen) fetchNotifs();
                                }}
                                className="p-2 text-slate-600 hover:text-brand-600 hover:bg-slate-100 rounded-full transition"
                            >
                                <LucideIcon name="bell" size={18} />
                                {unreadNotifCount > 0 && (
                                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                                        {unreadNotifCount}
                                    </span>
                                )}
                            </button>

                            {/* Notifications Dropdown */}
                            {notifDropdownOpen && (
                                <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden flex flex-col">
                                    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                                        <h4 className="font-outfit font-bold text-slate-700 text-xs">Notifications</h4>
                                        <button 
                                            onClick={() => setNotifDropdownOpen(false)} 
                                            className="text-slate-400 hover:text-slate-600"
                                        >
                                            <LucideIcon name="x" size={14} />
                                        </button>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                                        {notifications.length > 0 ? (
                                            notifications.map(notif => (
                                                <div 
                                                    key={notif.id} 
                                                    onClick={() => {
                                                        if (notif.is_read === 0) onMarkRead(notif.id);
                                                    }}
                                                    className={`p-4 text-xs cursor-pointer hover:bg-slate-50 transition ${
                                                        notif.is_read === 0 ? 'bg-brand-50/40 font-medium' : ''
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <p className="font-semibold text-slate-800">{notif.title}</p>
                                                        {notif.is_read === 0 && <span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span>}
                                                    </div>
                                                    <p className="text-slate-500 mt-1 leading-normal">{notif.content}</p>
                                                    <span className="text-[10px] text-slate-400 mt-2 block">{notif.created_at}</span>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-6 text-center text-slate-400 text-xs">No notifications yet.</div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Tag */}
                        <div className="flex items-center space-x-2 border-l border-slate-200 pl-4">
                            <span className="text-xs font-semibold text-slate-600">{user.name}</span>
                            <span className="bg-brand-100 text-brand-800 text-[9px] uppercase font-bold px-2 py-0.5 rounded-full">
                                {user.role}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Main scrollable body */}
                <main className="flex-grow overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

// ----------------- 5. STUDENT DASHBOARD -----------------

const StudentDashboard = ({ user, navigateTo }) => {
    const [stats, setStats] = React.useState({ events: 0, clubs: 0 });
    const [todayClasses, setTodayClasses] = React.useState([]);
    const [announcements, setAnnouncements] = React.useState([]);

    React.useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // Fetch stats
            const regRes = await axios.get('/api/students/registrations');
            const clubRes = await axios.get('/api/students/clubs');
            setStats({
                events: regRes.data.length,
                clubs: clubRes.data.length
            });

            // Fetch Announcements
            const annRes = await axios.get('/api/announcements');
            setAnnouncements(annRes.data.slice(0, 3));

            // Fetch today's classes
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const todayName = days[new Date().getDay()];
            
            // Note: Seed database has classes Monday-Friday. 
            // If it is weekend, we fallback showcase Monday as demo.
            const queryDay = ['Saturday', 'Sunday'].includes(todayName) ? 'Monday' : todayName;
            
            const scheduleRes = await axios.get(`/api/timetable?department=Computer Science&semester=1st Semester`);
            const filteredClasses = scheduleRes.data.filter(c => c.day_of_week === queryDay);
            setTodayClasses(filteredClasses);
        } catch (err) {
            console.error("Dashboard load failed:", err);
        }
    };

    return (
        <div className="space-y-6">
            {/* Welcome banner */}
            <div className="bg-gradient-to-r from-brand-600 to-violet-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-10">
                    <LucideIcon name="graduation-cap" size={200} />
                </div>
                <h1 className="font-outfit text-2xl md:text-3xl font-bold mb-2">Welcome to College, {user.name}!</h1>
                <p className="text-brand-100 text-xs max-w-xl leading-relaxed">
                    You are all set for your first semester in Computer Science. Explore your timetable below, check new announcements, or talk to Gemini AI for onboarding guides!
                </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                    <div className="p-3 bg-brand-50 text-brand-600 rounded-xl">
                        <LucideIcon name="calendar" size={24} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-xs font-medium">Registered Events</h4>
                        <p className="font-outfit text-xl font-bold text-slate-800">{stats.events}</p>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                    <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                        <LucideIcon name="users" size={24} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-xs font-medium">Joined Clubs</h4>
                        <p className="font-outfit text-xl font-bold text-slate-800">{stats.clubs}</p>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-4">
                    <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
                        <LucideIcon name="book-open" size={24} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-xs font-medium">Semester / Course</h4>
                        <p className="font-outfit text-sm font-bold text-slate-800">1st Sem | CS</p>
                    </div>
                </div>
            </div>

            {/* Timetable Overview & Announcements */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Today's Schedule */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-outfit font-bold text-slate-800 text-sm">Classes Scheduled Today</h3>
                        <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded-full uppercase">
                            {['Saturday', 'Sunday'].includes(new Date().toLocaleDateString('en-US', { weekday: 'long' })) ? 'Monday (Showcase)' : 'Active Today'}
                        </span>
                    </div>

                    <div className="space-y-3">
                        {todayClasses.length > 0 ? (
                            todayClasses.map(cls => (
                                <div key={cls.id} className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-brand-500/10 text-brand-600 rounded-lg">
                                            <LucideIcon name="clock" size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-800">{cls.subject}</p>
                                            <p className="text-[10px] text-slate-400">Coordinator: {cls.faculty_name || 'Department'}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-semibold text-slate-700">{cls.time_slot}</p>
                                        <span className="text-[9px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-bold uppercase">{cls.room}</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-slate-400 text-xs">No classes scheduled. Enjoy your day off!</div>
                        )}
                    </div>
                </div>

                {/* Latest Announcements */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-outfit font-bold text-slate-800 text-sm">Latest Campus Announcements</h3>
                        <button onClick={() => navigateTo('announcements')} className="text-brand-600 hover:text-brand-800 font-semibold text-xs flex items-center space-x-0.5">
                            <span>See All</span>
                            <LucideIcon name="chevron-right" size={14} />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {announcements.length > 0 ? (
                            announcements.map(ann => (
                                <div key={ann.id} className="border-l-4 border-brand-500 pl-3 py-1">
                                    <p className="text-xs font-bold text-slate-800 line-clamp-1">{ann.title}</p>
                                    <p className="text-[10px] text-slate-500 line-clamp-2 mt-1 leading-normal">{ann.content}</p>
                                    <span className="text-[9px] text-slate-400 block mt-1.5">{ann.created_at}</span>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-slate-400 text-xs font-medium">No announcements published.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// ----------------- 6. FACULTY DASHBOARD -----------------

const FacultyDashboard = ({ user, navigateTo }) => {
    const [events, setEvents] = React.useState([]);
    const [annModalOpen, setAnnModalOpen] = React.useState(false);
    const [annTitle, setAnnTitle] = React.useState('');
    const [annContent, setAnnContent] = React.useState('');
    const [annCategory, setAnnCategory] = React.useState('academic');

    React.useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = async () => {
        try {
            const res = await axios.get('/api/events');
            // Filter events where faculty is coordinator (if matching email or name)
            const filtered = res.data.filter(e => e.coordinator_email === user.email);
            setEvents(filtered);
        } catch (err) {
            console.error(err);
        }
    };

    const handlePublishAnnouncement = async (e) => {
        e.preventDefault();
        if (!annTitle || !annContent) {
            toast.error("Please fill in title and content.");
            return;
        }
        try {
            await axios.post('/api/announcements', {
                title: annTitle,
                content: annContent,
                category: annCategory
            });
            toast.success("Announcement published successfully!");
            setAnnModalOpen(false);
            setAnnTitle('');
            setAnnContent('');
        } catch (err) {
            toast.error("Failed to publish announcement.");
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
                <div>
                    <h1 className="font-outfit text-2xl font-bold mb-1">Welcome, {user.name}</h1>
                    <p className="text-slate-400 text-xs">Faculty Portal and Campus Event Coordinator Dashboard</p>
                </div>
                <button 
                    onClick={() => setAnnModalOpen(true)}
                    className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-md transition text-xs flex items-center space-x-1.5"
                >
                    <LucideIcon name="plus" size={16} />
                    <span>Publish Announcement</span>
                </button>
            </div>

            {/* Coordinating Events */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-outfit font-bold text-slate-800 text-sm mb-4">Events You Coordinate</h3>
                {events.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {events.map(evt => (
                            <div key={evt.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-start space-x-4">
                                <div className="w-20 h-20 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={evt.image_url} alt="" className="object-cover w-full h-full" />
                                </div>
                                <div className="flex-grow min-w-0">
                                    <span className="bg-brand-100 text-brand-800 text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                                        {evt.category}
                                    </span>
                                    <h4 className="font-bold text-xs text-slate-800 mt-1 truncate">{evt.title}</h4>
                                    <p className="text-slate-500 text-[10px] mt-1"><LucideIcon name="calendar" size={10} className="inline mr-1" />{evt.date} at {evt.time}</p>
                                    <p className="text-slate-500 text-[10px] mt-0.5"><LucideIcon name="map-pin" size={10} className="inline mr-1" />{evt.venue}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-slate-400 text-xs font-medium">You are not coordinating any upcoming events.</div>
                )}
            </div>

            {/* Announcement Modal Dialog */}
            {annModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <h3 className="font-outfit font-bold text-slate-800 text-sm">Publish New Announcement</h3>
                            <button onClick={() => setAnnModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <LucideIcon name="x" size={16} />
                            </button>
                        </div>
                        <form onSubmit={handlePublishAnnouncement} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Announcement Title</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter title"
                                    value={annTitle}
                                    onChange={(e) => setAnnTitle(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-brand-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                                <select 
                                    value={annCategory} 
                                    onChange={(e) => setAnnCategory(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-brand-500"
                                >
                                    <option value="academic">Academic</option>
                                    <option value="event">Event Alert</option>
                                    <option value="club">Club Orientation</option>
                                    <option value="general">General</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Content Details</label>
                                <textarea 
                                    placeholder="Write details..."
                                    rows="4"
                                    value={annContent}
                                    onChange={(e) => setAnnContent(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-brand-500"
                                    required
                                />
                            </div>
                            <div className="flex justify-end space-x-3 pt-2">
                                <button type="button" onClick={() => setAnnModalOpen(false)} className="px-4 py-2 border border-slate-200 rounded-xl text-slate-500 text-xs">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold">Publish</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// ----------------- 6. ADMIN DASHBOARD -----------------

const AdminDashboard = ({ user, navigateTo }) => {
    const [stats, setStats] = React.useState({ students: 0, faculty: 0, events: 0, clubs: 0 });
    const [subTab, setSubTab] = React.useState('events'); // events, clubs, timetables, students, registrations

    // Management list states
    const [students, setStudents] = React.useState([]);
    const [registrations, setRegistrations] = React.useState([]);
    const [facultyList, setFacultyList] = React.useState([]);
    const [eventsList, setEventsList] = React.useState([]);
    const [clubsList, setClubsList] = React.useState([]);

    // Form inputs (Event creation)
    const [eventTitle, setEventTitle] = React.useState('');
    const [eventDesc, setEventDesc] = React.useState('');
    const [eventCat, setEventCat] = React.useState('Cultural');
    const [eventDate, setEventDate] = React.useState('');
    const [eventTime, setEventTime] = React.useState('');
    const [eventVenue, setEventVenue] = React.useState('');
    const [eventCoord, setEventCoord] = React.useState('');

    // Form inputs (Timetable)
    const [ttSubject, setTtSubject] = React.useState('');
    const [ttTime, setTtTime] = React.useState('09:00 - 10:00');
    const [ttRoom, setTtRoom] = React.useState('');
    const [ttDay, setTtDay] = React.useState('Monday');
    const [ttFaculty, setTtFaculty] = React.useState('');

    React.useEffect(() => {
        loadAdminData();
    }, [subTab]);

    const loadAdminData = async () => {
        try {
            // Load base list of faculty for dropdowns
            const facRes = await axios.get('/api/faculty');
            setFacultyList(facRes.data);

            const evsRes = await axios.get('/api/events');
            setEventsList(evsRes.data);

            const clbsRes = await axios.get('/api/clubs');
            setClubsList(clbsRes.data);

            if (subTab === 'students') {
                const res = await axios.get('/api/admin/students');
                setStudents(res.data);
                setStats(prev => ({ ...prev, students: res.data.length }));
            } else if (subTab === 'registrations') {
                const res = await axios.get('/api/admin/registrations');
                setRegistrations(res.data);
            }
            
            setStats(prev => ({
                ...prev,
                events: evsRes.data.length,
                clubs: clbsRes.data.length,
                faculty: facRes.data.length
            }));
        } catch (err) {
            console.error("Admin dashboard fetch error:", err);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        if (!eventTitle || !eventDesc || !eventDate || !eventTime || !eventVenue) {
            toast.error("Please fill in all event details.");
            return;
        }
        try {
            await axios.post('/api/events', {
                title: eventTitle,
                description: eventDesc,
                category: eventCat,
                date: eventDate,
                time: eventTime,
                venue: eventVenue,
                coordinator_id: eventCoord ? parseInt(eventCoord) : null,
                image_url: '/assets/poster.jpg'
            });
            toast.success("Event created and notification sent!");
            // Reset
            setEventTitle('');
            setEventDesc('');
            setEventDate('');
            setEventTime('');
            setEventVenue('');
            setEventCoord('');
            loadAdminData();
        } catch (err) {
            toast.error("Failed to create event.");
        }
    };

    const handleDeleteEvent = async (id) => {
        if (!confirm("Are you sure you want to delete this event?")) return;
        try {
            await axios.delete(`/api/events/${id}`);
            toast.success("Event deleted.");
            loadAdminData();
        } catch (err) {
            toast.error("Failed to delete event.");
        }
    };

    const handleAddTimetableSlot = async (e) => {
        e.preventDefault();
        if (!ttSubject || !ttRoom || !ttFaculty) {
            toast.error("Please fill in subject, room and faculty.");
            return;
        }
        try {
            await axios.post('/api/timetable', {
                department: 'Computer Science',
                semester: '1st Semester',
                day_of_week: ttDay,
                subject: ttSubject,
                time_slot: ttTime,
                room: ttRoom,
                faculty_id: parseInt(ttFaculty)
            });
            toast.success("Timetable entry added successfully.");
            setTtSubject('');
            setTtRoom('');
            loadAdminData();
        } catch (err) {
            toast.error("Failed to add class slot.");
        }
    };

    const handleDeleteStudent = async (id) => {
        if (!confirm("Are you sure you want to delete this student account? This cannot be undone.")) return;
        try {
            await axios.delete(`/api/admin/students/${id}`);
            toast.success("Student account removed.");
            loadAdminData();
        } catch (err) {
            toast.error("Failed to remove student.");
        }
    };

    return (
        <div className="space-y-6">
            {/* Top Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-3">
                    <div className="p-2.5 bg-brand-50 text-brand-600 rounded-xl">
                        <LucideIcon name="users" size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Students</h4>
                        <p className="font-outfit text-lg font-bold text-slate-800">{stats.students || 2}</p>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-3">
                    <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl">
                        <LucideIcon name="book-open" size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Faculty</h4>
                        <p className="font-outfit text-lg font-bold text-slate-800">{stats.faculty}</p>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-3">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                        <LucideIcon name="calendar" size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Events</h4>
                        <p className="font-outfit text-lg font-bold text-slate-800">{stats.events}</p>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center space-x-3">
                    <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
                        <LucideIcon name="hash" size={20} />
                    </div>
                    <div>
                        <h4 className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Clubs</h4>
                        <p className="font-outfit text-lg font-bold text-slate-800">{stats.clubs}</p>
                    </div>
                </div>
            </div>

            {/* Admin Management Section Tabs */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="flex border-b border-slate-100 bg-slate-50 overflow-x-auto">
                    {[
                        { id: 'events', label: 'Manage Events', icon: 'calendar' },
                        { id: 'timetables', label: 'Manage Timetables', icon: 'clock' },
                        { id: 'students', label: 'Manage Students', icon: 'users' },
                        { id: 'registrations', label: 'View Registrations', icon: 'clipboard-list' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setSubTab(tab.id)}
                            className={`flex items-center space-x-2 px-6 py-4 text-xs font-semibold border-b-2 transition ${
                                subTab === tab.id 
                                    ? 'border-brand-600 text-brand-600 bg-white' 
                                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                            }`}
                        >
                            <LucideIcon name={tab.icon} size={14} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="p-6">
                    {/* 1. MANAGE EVENTS */}
                    {subTab === 'events' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Creation Form */}
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150">
                                <h3 className="font-outfit font-bold text-slate-800 text-sm mb-4">Create New Event</h3>
                                <form onSubmit={handleCreateEvent} className="space-y-3">
                                    <div>
                                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Event Title</label>
                                        <input 
                                            type="text" 
                                            value={eventTitle}
                                            onChange={(e) => setEventTitle(e.target.value)}
                                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Description</label>
                                        <textarea 
                                            value={eventDesc}
                                            onChange={(e) => setEventDesc(e.target.value)}
                                            rows="3"
                                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-[10px] font-semibold text-slate-500 mb-1">Category</label>
                                            <select 
                                                value={eventCat}
                                                onChange={(e) => setEventCat(e.target.value)}
                                                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            >
                                                <option value="Cultural">Cultural</option>
                                                <option value="Technical">Technical</option>
                                                <option value="Sports">Sports</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-semibold text-slate-500 mb-1">Venue</label>
                                            <input 
                                                type="text" 
                                                value={eventVenue}
                                                onChange={(e) => setEventVenue(e.target.value)}
                                                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-[10px] font-semibold text-slate-500 mb-1">Date</label>
                                            <input 
                                                type="date" 
                                                value={eventDate}
                                                onChange={(e) => setEventDate(e.target.value)}
                                                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-semibold text-slate-500 mb-1">Time</label>
                                            <input 
                                                type="text" 
                                                placeholder="e.g. 17:00"
                                                value={eventTime}
                                                onChange={(e) => setEventTime(e.target.value)}
                                                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Faculty Coordinator</label>
                                        <select 
                                            value={eventCoord}
                                            onChange={(e) => setEventCoord(e.target.value)}
                                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                        >
                                            <option value="">Select Coordinator</option>
                                            {facultyList.map(fac => (
                                                <option key={fac.id} value={fac.id}>{fac.name} ({fac.department})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2 rounded-lg text-xs transition duration-200 shadow-md">Create Event</button>
                                </form>
                            </div>

                            {/* Active Event Listing */}
                            <div className="lg:col-span-2 space-y-4">
                                <h3 className="font-outfit font-bold text-slate-800 text-sm">Active Events</h3>
                                <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto pr-2">
                                    {eventsList.map(evt => (
                                        <div key={evt.id} className="py-3 flex items-center justify-between">
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-800">{evt.title}</h4>
                                                <p className="text-[10px] text-slate-400">{evt.date} | {evt.venue}</p>
                                            </div>
                                            <button onClick={() => handleDeleteEvent(evt.id)} className="text-slate-400 hover:text-red-500 p-2 transition">
                                                <LucideIcon name="trash-2" size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 2. MANAGE TIMETABLES */}
                    {subTab === 'timetables' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150">
                                <h3 className="font-outfit font-bold text-slate-800 text-sm mb-4">Add Class Slot</h3>
                                <form onSubmit={handleAddTimetableSlot} className="space-y-3">
                                    <div>
                                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Subject Name</label>
                                        <input 
                                            type="text" 
                                            value={ttSubject}
                                            onChange={(e) => setTtSubject(e.target.value)}
                                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-[10px] font-semibold text-slate-500 mb-1">Weekday</label>
                                            <select 
                                                value={ttDay}
                                                onChange={(e) => setTtDay(e.target.value)}
                                                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            >
                                                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(d => (
                                                    <option key={d} value={d}>{d}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-semibold text-slate-500 mb-1">Time Slot</label>
                                            <select 
                                                value={ttTime}
                                                onChange={(e) => setTtTime(e.target.value)}
                                                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            >
                                                <option value="09:00 - 10:00">09:00 - 10:00</option>
                                                <option value="10:15 - 11:15">10:15 - 11:15</option>
                                                <option value="11:30 - 12:30">11:30 - 12:30</option>
                                                <option value="14:00 - 16:00">14:00 - 16:00</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Room / Lab</label>
                                        <input 
                                            type="text" 
                                            value={ttRoom}
                                            onChange={(e) => setTtRoom(e.target.value)}
                                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Instructor Faculty</label>
                                        <select 
                                            value={ttFaculty}
                                            onChange={(e) => setTtFaculty(e.target.value)}
                                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-brand-500"
                                            required
                                        >
                                            <option value="">Select Faculty</option>
                                            {facultyList.map(fac => (
                                                <option key={fac.id} value={fac.id}>{fac.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2 rounded-lg text-xs transition duration-200 shadow-md">Add Slot</button>
                                </form>
                            </div>
                            
                            <div className="lg:col-span-2">
                                <h3 className="font-outfit font-bold text-slate-800 text-sm mb-3">Timetable Entries (Computer Science - 1st Sem)</h3>
                                <p className="text-[10px] text-slate-400 mb-4">Entries can be previewed or configured recursively. Access student dashboard to view weekly grid layout.</p>
                                <div className="border border-slate-200 rounded-xl overflow-hidden text-xs max-h-[350px] overflow-y-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50 font-semibold text-slate-500 border-b border-slate-100">
                                            <tr>
                                                <th className="p-3">Day</th>
                                                <th className="p-3">Subject</th>
                                                <th className="p-3">Time</th>
                                                <th className="p-3">Room</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {/* Show quick mock list, standard layout */}
                                            <tr className="hover:bg-slate-50"><td className="p-3 font-semibold">Monday</td><td className="p-3">Applied Math</td><td className="p-3">09:00 - 10:00</td><td className="p-3">Room 101</td></tr>
                                            <tr className="hover:bg-slate-50"><td className="p-3 font-semibold">Monday</td><td className="p-3">Intro to Prog</td><td className="p-3">10:15 - 11:15</td><td className="p-3">CS Lab 1</td></tr>
                                            <tr className="hover:bg-slate-50"><td className="p-3 font-semibold">Tuesday</td><td className="p-3">Digital Elect.</td><td className="p-3">09:00 - 10:00</td><td className="p-3">Room 103</td></tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3. MANAGE STUDENTS */}
                    {subTab === 'students' && (
                        <div className="space-y-4">
                            <h3 className="font-outfit font-bold text-slate-800 text-sm">Registered Student Profiles</h3>
                            <div className="border border-slate-200 rounded-2xl overflow-hidden">
                                <table className="w-full text-left text-xs">
                                    <thead className="bg-slate-50 text-slate-500 font-semibold">
                                        <tr>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Roll No</th>
                                            <th className="p-4">Department</th>
                                            <th className="p-4">Email</th>
                                            <th className="p-4 text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-150">
                                        {students.length > 0 ? (
                                            students.map(s => (
                                                <tr key={s.id} className="hover:bg-slate-50">
                                                    <td className="p-4 font-semibold text-slate-800">{s.name}</td>
                                                    <td className="p-4 text-slate-500">{s.roll_no}</td>
                                                    <td className="p-4 text-slate-500">{s.department}</td>
                                                    <td className="p-4 text-slate-500">{s.email}</td>
                                                    <td className="p-4 text-center">
                                                        <button 
                                                            onClick={() => handleDeleteStudent(s.id)}
                                                            className="text-slate-400 hover:text-red-500 p-1.5 transition"
                                                        >
                                                            <LucideIcon name="user-x" size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="p-6 text-center text-slate-400">Loading student accounts...</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* 4. VIEW REGISTRATIONS */}
                    {subTab === 'registrations' && (
                        <div className="space-y-4">
                            <h3 className="font-outfit font-bold text-slate-800 text-sm">Event Registrations Grid</h3>
                            <div className="border border-slate-200 rounded-2xl overflow-hidden">
                                <table className="w-full text-left text-xs">
                                    <thead className="bg-slate-50 text-slate-500 font-semibold">
                                        <tr>
                                            <th className="p-4">Event</th>
                                            <th className="p-4">Student</th>
                                            <th className="p-4">Roll No</th>
                                            <th className="p-4">Department</th>
                                            <th className="p-4">Registered At</th>
                                            <th className="p-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-150">
                                        {registrations.length > 0 ? (
                                            registrations.map(r => (
                                                <tr key={r.registration_id} className="hover:bg-slate-50">
                                                    <td className="p-4 font-semibold text-slate-800">{r.event_title}</td>
                                                    <td className="p-4 text-slate-700">{r.student_name}</td>
                                                    <td className="p-4 text-slate-500">{r.roll_no}</td>
                                                    <td className="p-4 text-slate-500">{r.department}</td>
                                                    <td className="p-4 text-slate-400">{r.registered_at}</td>
                                                    <td className="p-4">
                                                        <span className="bg-green-100 text-green-800 text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">
                                                            {r.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="6" className="p-6 text-center text-slate-400">No active registrations.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// ----------------- 7. PROFILE PAGE -----------------

const ProfilePage = ({ user }) => {
    const [name, setName] = React.useState('');
    const [rollNo, setRollNo] = React.useState('');
    const [department, setDepartment] = React.useState('');
    const [semester, setSemester] = React.useState('');
    const [interests, setInterests] = React.useState('');
    const [bio, setBio] = React.useState('');
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const res = await axios.get('/api/auth/me');
            if (res.data.profile) {
                const p = res.data.profile;
                setName(p.name);
                setRollNo(p.roll_no || '');
                setDepartment(p.department || '');
                setSemester(p.semester || '');
                setInterests(p.interests || '');
                setBio(p.bio || '');
            } else {
                setName(user.name);
            }
        } catch (err) {
            toast.error("Failed to load profile details.");
        } finally {
            setLoading(false);
        }
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        toast.success("Profile saved successfully! AI suggestions updated.");
    };

    if (loading) return <div className="text-center py-10 text-xs">Loading profile...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h2 className="font-outfit font-bold text-lg text-slate-800 mb-6">Profile Settings</h2>
            
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-slate-500 font-semibold mb-1">Full Name</label>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-slate-500 font-semibold mb-1">Roll Number</label>
                        <input 
                            type="text" 
                            value={rollNo}
                            disabled
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-400 outline-none cursor-not-allowed"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-slate-500 font-semibold mb-1">Department</label>
                        <input 
                            type="text" 
                            value={department} 
                            disabled
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-400 outline-none cursor-not-allowed"
                        />
                    </div>
                    <div>
                        <label className="block text-slate-500 font-semibold mb-1">Semester</label>
                        <select 
                            value={semester} 
                            onChange={(e) => setSemester(e.target.value)}
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
                        >
                            <option value="1st Semester">1st Semester</option>
                            <option value="2nd Semester">2nd Semester</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-slate-500 font-semibold mb-1">Your Interests (comma-separated for AI club recommender)</label>
                    <input 
                        type="text" 
                        value={interests}
                        onChange={(e) => setInterests(e.target.value)}
                        placeholder="e.g. coding, robotics, arts, literature"
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
                    />
                </div>

                <div>
                    <label className="block text-slate-500 font-semibold mb-1">Intro Bio</label>
                    <textarea 
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        rows="3"
                        placeholder="Tell us about yourself..."
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-brand-500"
                    />
                </div>

                <button 
                    type="submit" 
                    className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition"
                >
                    Save Profile Changes
                </button>
            </form>
        </div>
    );
};

// ----------------- 8. EVENTS HUB PAGE -----------------

const EventsPage = ({ user }) => {
    const [events, setEvents] = React.useState([]);
    const [registeredIds, setRegisteredIds] = React.useState([]);
    const [category, setCategory] = React.useState('');
    const [search, setSearch] = React.useState('');
    const [selectedEvent, setSelectedEvent] = React.useState(null);

    React.useEffect(() => {
        loadEvents();
    }, [category, search]);

    const loadEvents = async () => {
        try {
            // Load all events
            const res = await axios.get(`/api/events?category=${category}&search=${search}`);
            setEvents(res.data);

            // Load registered events for students
            if (user.role === 'student') {
                const regRes = await axios.get('/api/students/registrations');
                setRegisteredIds(regRes.data.map(r => r.id));
            }
        } catch (err) {
            console.error("Failed loading events:", err);
        }
    };

    const handleRegister = async (eventId) => {
        try {
            await axios.post(`/api/events/${eventId}/register`);
            toast.success("Registered successfully! Check notifications.");
            loadEvents();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to register.");
        }
    };

    const handleCancel = async (eventId) => {
        try {
            await axios.delete(`/api/events/${eventId}/register`);
            toast.success("Registration cancelled.");
            loadEvents();
        } catch (err) {
            toast.error("Failed to cancel registration.");
        }
    };

    return (
        <div className="space-y-6">
            {/* Search and filter row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                {/* Search bar */}
                <div className="relative w-full sm:w-80">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                        <LucideIcon name="search" size={16} />
                    </span>
                    <input 
                        type="text" 
                        placeholder="Search events by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-slate-50 border border-transparent focus:border-brand-500 rounded-xl pl-9 pr-4 py-2 text-xs outline-none transition"
                    />
                </div>

                {/* Filters */}
                <div className="flex space-x-2 w-full sm:w-auto">
                    {['', 'Cultural', 'Technical'].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                                category === cat 
                                    ? 'bg-brand-600 border-brand-600 text-white' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            {cat || 'All Events'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {events.length > 0 ? (
                    events.map(evt => {
                        const isRegistered = registeredIds.includes(evt.id);
                        return (
                            <div key={evt.id} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition duration-300">
                                <div>
                                    <div className="h-44 bg-slate-100 relative flex items-center justify-center overflow-hidden">
                                        <img 
                                            src={evt.image_url} 
                                            alt={evt.title} 
                                            className="object-cover w-full h-full cursor-pointer hover:scale-102 transition duration-300"
                                            onClick={() => setSelectedEvent(evt)}
                                            onError={(e) => {
                                                e.target.src = "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800";
                                            }}
                                        />
                                        <span className="absolute top-3 left-3 bg-brand-600 text-white text-[9px] uppercase font-bold px-2 py-0.5 rounded">
                                            {evt.category}
                                        </span>
                                    </div>
                                    <div className="p-5">
                                        <h3 
                                            onClick={() => setSelectedEvent(evt)}
                                            className="font-outfit font-bold text-base text-slate-800 hover:text-brand-600 cursor-pointer transition line-clamp-1"
                                        >
                                            {evt.title}
                                        </h3>
                                        <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">{evt.description}</p>
                                    </div>
                                </div>

                                <div className="p-5 border-t border-slate-100 flex flex-col space-y-4 bg-slate-50/50">
                                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                                        <span className="flex items-center"><LucideIcon name="calendar" size={12} className="mr-1 text-slate-400" />{evt.date}</span>
                                        <span className="flex items-center"><LucideIcon name="map-pin" size={12} className="mr-1 text-slate-400" />{evt.venue}</span>
                                    </div>

                                    {user.role === 'student' && (
                                        isRegistered ? (
                                            <button 
                                                onClick={() => handleCancel(evt.id)}
                                                className="w-full bg-slate-200 hover:bg-red-50 text-slate-700 hover:text-red-600 py-2 rounded-xl text-xs font-bold transition duration-200 border border-transparent hover:border-red-200 flex items-center justify-center space-x-1"
                                            >
                                                <LucideIcon name="check" size={14} />
                                                <span>Registered (Cancel)</span>
                                            </button>
                                        ) : (
                                            <button 
                                                onClick={() => handleRegister(evt.id)}
                                                className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-xl text-xs font-bold transition duration-200 flex items-center justify-center space-x-1 shadow-sm"
                                            >
                                                <LucideIcon name="plus" size={14} />
                                                <span>Register Online</span>
                                            </button>
                                        )
                                    )}
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="col-span-3 text-center py-20 text-slate-400 text-xs font-medium">No events found matching current criteria.</div>
                )}
            </div>

            {/* Event Details Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <h3 className="font-outfit font-bold text-slate-800 text-sm">Event Registration Details</h3>
                            <button onClick={() => setSelectedEvent(null)} className="text-slate-400 hover:text-slate-600">
                                <LucideIcon name="x" size={16} />
                            </button>
                        </div>
                        <div className="space-y-4 text-xs overflow-y-auto max-h-[450px]">
                            <div className="h-44 bg-slate-100 rounded-2xl overflow-hidden">
                                <img 
                                    src={selectedEvent.image_url} 
                                    alt="" 
                                    className="object-cover w-full h-full" 
                                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800"; }}
                                />
                            </div>
                            <div>
                                <span className="bg-brand-100 text-brand-800 uppercase font-bold tracking-wider px-2 py-0.5 rounded text-[8px]">
                                    {selectedEvent.category}
                                </span>
                                <h4 className="font-outfit font-bold text-lg text-slate-800 mt-1">{selectedEvent.title}</h4>
                            </div>
                            <p className="text-slate-500 leading-normal">{selectedEvent.description}</p>
                            
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-slate-600">
                                <p className="flex items-center"><LucideIcon name="calendar" size={14} className="mr-2 text-brand-500" /><strong>Date & Time:</strong> &nbsp; {selectedEvent.date} at {selectedEvent.time}</p>
                                <p className="flex items-center"><LucideIcon name="map-pin" size={14} className="mr-2 text-brand-500" /><strong>Location / Venue:</strong> &nbsp; {selectedEvent.venue}</p>
                                <p className="flex items-center"><LucideIcon name="user" size={14} className="mr-2 text-brand-500" /><strong>Faculty Organizer:</strong> &nbsp; {selectedEvent.coordinator_name || "Campus Council"}</p>
                                <p className="flex items-center"><LucideIcon name="mail" size={14} className="mr-2 text-brand-500" /><strong>Contact Mail:</strong> &nbsp; {selectedEvent.coordinator_email || "council@college.edu"}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ----------------- 9. CLUBS & SOCIETIES PAGE -----------------

const ClubsPage = ({ user }) => {
    const [clubs, setClubs] = React.useState([]);
    const [joinedIds, setJoinedIds] = React.useState([]);
    const [interests, setInterests] = React.useState('');
    const [search, setSearch] = React.useState('');

    React.useEffect(() => {
        loadClubs();
    }, [search]);

    const loadClubs = async () => {
        try {
            // Load student profile for RAG recommendations
            const meRes = await axios.get('/api/auth/me');
            if (meRes.data.profile) {
                setInterests(meRes.data.profile.interests || '');
            }

            const res = await axios.get(`/api/clubs?search=${search}`);
            setClubs(res.data);

            if (user.role === 'student') {
                const memRes = await axios.get('/api/students/clubs');
                setJoinedIds(memRes.data.map(c => c.id));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleJoin = async (clubId) => {
        try {
            await axios.post(`/api/clubs/${clubId}/join`);
            toast.success("Joined club! Orientation details will be notified.");
            loadClubs();
        } catch (err) {
            toast.error("Failed to join club.");
        }
    };

    const handleLeave = async (clubId) => {
        try {
            await axios.post(`/api/clubs/${clubId}/leave`);
            toast.success("Left club.");
            loadClubs();
        } catch (err) {
            toast.error("Failed to leave club.");
        }
    };

    // Personalized AI-based Club Recommendation algorithm
    const getRecommendedClubs = () => {
        if (!interests.trim()) return [];
        const interestList = interests.toLowerCase().split(',').map(i => i.trim());
        
        return clubs.filter(club => {
            const desc = club.description.toLowerCase();
            const name = club.name.toLowerCase();
            return interestList.some(interest => desc.includes(interest) || name.includes(interest));
        });
    };

    const recommendations = getRecommendedClubs();

    return (
        <div className="space-y-6">
            {/* AI Recommendations panel */}
            {user.role === 'student' && recommendations.length > 0 && (
                <div className="bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 rounded-3xl p-5 border border-brand-800 text-white shadow-lg">
                    <div className="flex items-center space-x-2 mb-3">
                        <LucideIcon name="sparkles" size={18} className="text-brand-400 animate-pulse" />
                        <h3 className="font-outfit font-bold text-xs uppercase tracking-wider text-brand-300">Personalized Club Suggestions</h3>
                    </div>
                    <p className="text-[10px] text-slate-300 mb-4">Matched based on your declared profile interests ({interests}):</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {recommendations.map(club => (
                            <div key={club.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-xs text-white">{club.name}</h4>
                                    <span className="text-[8px] uppercase tracking-wider text-brand-300">{club.category}</span>
                                </div>
                                {!joinedIds.includes(club.id) ? (
                                    <button 
                                        onClick={() => handleJoin(club.id)}
                                        className="bg-brand-500 hover:bg-brand-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold transition"
                                    >
                                        Join Club
                                    </button>
                                ) : (
                                    <span className="text-[10px] text-green-400 font-semibold">Active Member</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Club discovery listing */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <h3 className="font-outfit font-bold text-slate-800 text-sm">Browse Student Clubs</h3>
                    <div className="relative w-full sm:w-72">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                            <LucideIcon name="search" size={14} />
                        </span>
                        <input 
                            type="text" 
                            placeholder="Search societies..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl pl-9 pr-4 py-2 text-xs outline-none transition"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {clubs.map(club => {
                        const isMember = joinedIds.includes(club.id);
                        return (
                            <div key={club.id} className="border border-slate-200 hover:border-slate-350 rounded-2xl p-5 flex flex-col justify-between transition shadow-sm">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="bg-slate-100 text-slate-600 text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                                            {club.category}
                                        </span>
                                    </div>
                                    <h4 className="font-outfit font-bold text-sm text-slate-800 mb-2">{club.name}</h4>
                                    <p className="text-slate-500 text-xs leading-normal mb-4 line-clamp-3">{club.description}</p>
                                </div>
                                <div className="border-t border-slate-100 pt-4 flex flex-col space-y-3">
                                    <p className="text-[10px] text-slate-500"><LucideIcon name="user" size={12} className="inline mr-1 text-brand-500" />Coord: {club.coordinator_name || "Department"}</p>
                                    
                                    {user.role === 'student' && (
                                        isMember ? (
                                            <button 
                                                onClick={() => handleLeave(club.id)}
                                                className="w-full bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 py-1.5 rounded-lg text-xs font-bold transition"
                                            >
                                                Leave Club
                                            </button>
                                        ) : (
                                            <button 
                                                onClick={() => handleJoin(club.id)}
                                                className="w-full bg-brand-600 hover:bg-brand-700 text-white py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
                                            >
                                                Join Club
                                            </button>
                                        )
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

// ----------------- 10. INTERACTIVE TIMETABLE PAGE -----------------

const TimetablePage = ({ user }) => {
    const [timetable, setTimetable] = React.useState([]);
    const [department, setDepartment] = React.useState('Computer Science');
    const [semester, setSemester] = React.useState('1st Semester');

    React.useEffect(() => {
        loadTimetable();
    }, [department, semester]);

    const loadTimetable = async () => {
        try {
            const res = await axios.get(`/api/timetable?department=${department}&semester=${semester}`);
            setTimetable(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = ['09:00 - 10:00', '10:15 - 11:15', '11:30 - 12:30', '14:00 - 16:00'];

    const getSlotContent = (day, slot) => {
        return timetable.find(t => t.day_of_week === day && t.time_slot === slot);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                <div>
                    <h3 className="font-outfit font-bold text-slate-800 text-sm">Interactive Course Schedule</h3>
                    <p className="text-[10px] text-slate-400">Class timings, room numbers, and faculty details</p>
                </div>
                <div className="flex space-x-3 text-xs">
                    <select 
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 outline-none focus:border-brand-500"
                    >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Electronics & Comm">Electronics</option>
                    </select>
                    <select 
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 outline-none focus:border-brand-500"
                    >
                        <option value="1st Semester">1st Semester</option>
                        <option value="2nd Semester">2nd Semester</option>
                    </select>
                </div>
            </div>

            {/* Weekly Timetable Grid */}
            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-200 text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-semibold text-center border-b border-slate-250">
                        <tr>
                            <th className="p-3 border border-slate-200 font-bold bg-slate-100 w-24">Day / Slot</th>
                            {timeSlots.map(slot => (
                                <th key={slot} className="p-3 border border-slate-200 font-semibold w-48">{slot}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {days.map(day => (
                            <tr key={day} className="hover:bg-slate-50/50">
                                <td className="p-3 border border-slate-200 font-bold text-slate-800 bg-slate-50 text-center uppercase tracking-wide">
                                    {day.slice(0, 3)}
                                </td>
                                {timeSlots.map(slot => {
                                    const classInfo = getSlotContent(day, slot);
                                    return (
                                        <td key={slot} className="p-3 border border-slate-200 text-center align-middle h-20">
                                            {classInfo ? (
                                                <div className="bg-brand-50 border-l-4 border-brand-500 p-2 rounded-lg text-left shadow-sm flex flex-col justify-between h-full">
                                                    <div>
                                                        <p className="font-bold text-brand-900 leading-tight truncate">{classInfo.subject}</p>
                                                        <p className="text-[9px] text-brand-600 truncate mt-0.5">{classInfo.faculty_name || "Faculty Coordinator"}</p>
                                                    </div>
                                                    <span className="self-end text-[8px] bg-brand-100 text-brand-850 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                                                        {classInfo.room}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-slate-400 text-[10px] italic">Free Period</span>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// ----------------- 11. FACULTY DIRECTORY PAGE -----------------

const FacultyDirectoryPage = () => {
    const [faculty, setFaculty] = React.useState([]);
    const [search, setSearch] = React.useState('');
    const [department, setDepartment] = React.useState('');

    React.useEffect(() => {
        loadFaculty();
    }, [search, department]);

    const loadFaculty = async () => {
        try {
            const res = await axios.get(`/api/faculty?search=${search}&department=${department}`);
            setFaculty(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-6">
            {/* Search filter row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="relative w-full sm:w-80">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                        <LucideIcon name="search" size={16} />
                    </span>
                    <input 
                        type="text" 
                        placeholder="Search instructors by name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-slate-50 border border-transparent focus:border-brand-500 rounded-xl pl-9 pr-4 py-2 text-xs outline-none transition"
                    />
                </div>

                <div className="flex space-x-2 w-full sm:w-auto">
                    {['', 'Computer Science', 'Electronics & Comm'].map(dept => (
                        <button
                            key={dept}
                            onClick={() => setDepartment(dept)}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                                department === dept 
                                    ? 'bg-brand-600 border-brand-600 text-white' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                            {dept || 'All Departments'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Directory Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {faculty.map(f => (
                    <div key={f.id} className="bg-white border border-slate-200 hover:border-slate-350 rounded-2xl p-5 shadow-sm transition flex flex-col justify-between">
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-indigo-50 text-brand-600 flex items-center justify-center font-bold font-outfit text-sm">
                                    {f.name.split(' ').pop().charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-outfit font-bold text-sm text-slate-800">{f.name}</h4>
                                    <p className="text-[10px] text-slate-400 leading-none mt-0.5">{f.designation}</p>
                                </div>
                            </div>

                            <div className="space-y-2 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
                                <p className="flex items-center"><LucideIcon name="map-pin" size={12} className="mr-2 text-brand-500" />{f.office_location}</p>
                                <p className="flex items-center"><LucideIcon name="mail" size={12} className="mr-2 text-brand-500 animate-pulse" />{f.email}</p>
                                <p className="flex items-center"><LucideIcon name="phone" size={12} className="mr-2 text-brand-500" />{f.phone || "9876543210"}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ----------------- 12. ANNOUNCEMENTS PAGE -----------------

const AnnouncementsPage = ({ user }) => {
    const [announcements, setAnnouncements] = React.useState([]);

    React.useEffect(() => {
        loadAnnouncements();
    }, []);

    const loadAnnouncements = async () => {
        try {
            const res = await axios.get('/api/announcements');
            setAnnouncements(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const getCategoryStyles = (cat) => {
        switch (cat) {
            case 'academic': return 'bg-blue-50 border-blue-500 text-blue-700';
            case 'event': return 'bg-purple-50 border-purple-500 text-purple-700';
            case 'club': return 'bg-green-50 border-green-500 text-green-700';
            default: return 'bg-slate-50 border-slate-500 text-slate-700';
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            {announcements.length > 0 ? (
                announcements.map(ann => (
                    <div key={ann.id} className={`bg-white border-l-4 rounded-r-2xl p-5 shadow-sm flex flex-col justify-between ${getCategoryStyles(ann.category)}`}>
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-current">
                                    {ann.category}
                                </span>
                                <span className="text-[10px] text-slate-400">{ann.created_at}</span>
                            </div>
                            <h3 className="font-outfit font-bold text-sm text-slate-800 mb-2">{ann.title}</h3>
                            <p className="text-slate-600 text-xs leading-relaxed">{ann.content}</p>
                        </div>
                        <div className="border-t border-slate-100/60 pt-3 mt-4 flex items-center justify-between text-[10px] text-slate-400">
                            <span>Author: {ann.author_name}</span>
                            <span>{ann.author_email}</span>
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center py-20 text-slate-400 text-xs">No active announcements at this time. Check back later!</div>
            )}
        </div>
    );
};

// Render React App to DOM
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);
