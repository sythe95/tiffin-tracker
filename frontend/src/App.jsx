import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Lock, LogOut, Check, Calendar, 
  IndianRupee, Utensils, Trash2, PlusCircle, ChevronDown,
  Users, UserPlus
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL;

// --- ANIMATION VARIANTS ---
const pageVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  in: { opacity: 1, y: 0, scale: 1 },
  out: { opacity: 0, y: -20, scale: 0.98 }
};

const tap = { scale: 0.95 };

// --- UI COMPONENTS ---
const GlassCard = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay, type: "spring" }}
    style={{
      background: "rgba(255, 255, 255, 0.03)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "24px",
      padding: "20px",
      marginBottom: "16px",
      boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)"
    }}
  >
    {children}
  </motion.div>
);

const GradientBtn = ({ children, onClick, danger = false }) => (
  <motion.button
    whileTap={tap}
    onClick={onClick}
    style={{
      width: "100%",
      padding: "16px",
      background: danger ? "#ff4757" : "linear-gradient(135deg, #7000ff 0%, #ae00ff 100%)",
      border: "none",
      borderRadius: "16px",
      color: "white",
      fontWeight: "600",
      fontSize: "1rem",
      cursor: "pointer",
      boxShadow: danger ? "0 4px 15px rgba(255, 71, 87, 0.3)" : "0 4px 15px rgba(112, 0, 255, 0.4)",
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
    }}
  >
    {children}
  </motion.button>
);

const GlassInput = (props) => (
  <div style={{ position: 'relative', marginBottom: '16px' }}>
    {props.icon && <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a0a0b0' }}>{props.icon}</div>}
    <input
      {...props}
      style={{
        width: "100%",
        padding: "16px 16px 16px 48px",
        background: "rgba(0, 0, 0, 0.2)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        color: "white",
        fontSize: "1rem",
        outline: "none",
        boxSizing: "border-box",
        ...props.style
      }}
    />
  </div>
);

// Custom Glass Dropdown
const GlassSelect = ({ icon, value, onChange, options }) => (
  <div style={{ position: 'relative', width: '100%' }}>
    {icon && <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a0a0b0', pointerEvents: 'none' }}>{icon}</div>}
    
    <select
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "16px 40px 16px 48px", // Extra padding for arrow
        background: "rgba(0, 0, 0, 0.2)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        color: "white",
        fontSize: "1rem",
        outline: "none",
        appearance: "none", // Hides default ugly arrow
        cursor: 'pointer'
      }}
    >
      {options.map(opt => (
        <option key={opt} value={opt} style={{ background: '#1a1c2e', color: 'white' }}>
          {opt}
        </option>
      ))}
    </select>

    {/* Custom Arrow Icon */}
    <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a0a0b0', pointerEvents: 'none' }}>
      <ChevronDown size={18} />
    </div>
  </div>
);

// Toast Notification Component
const SuccessToast = ({ message }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, x: "-50%" }}
    animate={{ opacity: 1, y: 0, x: "-50%" }}
    exit={{ opacity: 0, y: 20, x: "-50%" }}
    style={{
      position: 'fixed', bottom: '30px', left: '50%', 
      background: 'rgba(0, 255, 127, 0.2)', 
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(0, 255, 127, 0.4)',
      color: '#00ff7f', padding: '12px 24px', borderRadius: '50px',
      fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)', zIndex: 100
    }}
  >
    <Check size={18} /> {message}
  </motion.div>
);

// --- COMPONENT: Team Management ---
function MemberManager() {
    const [team, setTeam] = useState([]);
    const [newName, setNewName] = useState("");
    const [newPass, setNewPass] = useState("");

    useEffect(() => { fetchTeam(); }, []);

    const fetchTeam = () => {
        fetch(`${API_URL}/team`).then(r => r.json()).then(setTeam);
    };

    const addMember = async (e) => {
        e.preventDefault();
        if(!newName || !newPass) return;
        const res = await fetch(`${API_URL}/team`, {
            method: "POST", headers: {"Content-Type":"application/json"},
            body: JSON.stringify({ name: newName, password: newPass })
        });
        if(res.ok) { setNewName(""); setNewPass(""); fetchTeam(); }
        else alert("Name likely taken");
    };

    const toggleStatus = async (id, currentStatus) => {
        await fetch(`${API_URL}/team`, {
            method: "PUT", headers: {"Content-Type":"application/json"},
            body: JSON.stringify({ id, is_active: currentStatus ? 0 : 1 })
        });
        fetchTeam();
    };

    return (
        <motion.div initial={{opacity:0}} animate={{opacity:1}}>
            <GlassCard>
                <h3 style={{marginTop:0}}>Add New Member</h3>
                
                {/* FIXED FORM: Stacked Vertically for Mobile */}
                <form onSubmit={addMember} style={{display:'flex', flexDirection:'column', gap:'12px'}}>
                    
                    <GlassInput 
                        icon={<User size={18}/>} // Added icon for look
                        placeholder="Name" 
                        value={newName} 
                        onChange={e=>setNewName(e.target.value)} 
                        style={{marginBottom:0}} 
                    />
                    
                    <GlassInput 
                        icon={<Lock size={18}/>} // Added icon for look
                        placeholder="Password" 
                        value={newPass} 
                        onChange={e=>setNewPass(e.target.value)} 
                        style={{marginBottom:0}} 
                    />
                    
                    <button type="submit" className="btn" style={{
                        width:'100%', // Full width button
                        padding:'14px', 
                        borderRadius:'16px', 
                        background:'#2ecc71', 
                        color:'white',
                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
                    }}>
                        <UserPlus size={20} /> Add Member
                    </button>
                </form>
            </GlassCard>

            {/* Team List */}
            <h3 style={{marginLeft:'10px', opacity:0.7}}>Team Directory</h3>
            {team.map(member => (
                <GlassCard key={member.id}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <div style={{display:'flex', alignItems:'center', gap:'15px'}}>
                            <div style={{
                                background: member.is_active ? 'rgba(46, 204, 113, 0.2)' : 'rgba(255, 71, 87, 0.2)', 
                                padding:'10px', borderRadius:'50%'
                            }}>
                                <User size={20} color={member.is_active ? '#2ecc71' : '#ff4757'} />
                            </div>
                            <div>
                                <div style={{fontWeight:'bold', fontSize:'1.1rem', textDecoration: member.is_active ? 'none' : 'line-through', opacity: member.is_active ? 1 : 0.5}}>
                                    {member.name}
                                </div>
                                <div style={{fontSize:'0.85rem', opacity:0.5}}>Pass: {member.password_text}</div>
                            </div>
                        </div>

                        <button 
                            onClick={() => toggleStatus(member.id, member.is_active)}
                            style={{
                                background: member.is_active ? 'rgba(255, 71, 87, 0.1)' : 'rgba(46, 204, 113, 0.1)',
                                color: member.is_active ? '#ff4757' : '#2ecc71',
                                border:'none', padding:'8px 12px', borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'0.8rem'
                            }}
                        >
                            {member.is_active ? 'Deactivate' : 'Activate'}
                        </button>
                    </div>
                </GlassCard>
            ))}
        </motion.div>
    );
}

// --- COMPONENT: Recorder Dashboard ---
function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("entry"); 
  
  // Entry Tab State
  const [users, setUsers] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [mealType, setMealType] = useState("Lunch");
  const [price, setPrice] = useState("100");
  const [selectedUsers, setSelectedUsers] = useState({});
  
  // Toast State
  const [toastMsg, setToastMsg] = useState(""); // Changed boolean to string

  // Ledger Tab State
  const [history, setHistory] = useState([]);
  const [historyMonth, setHistoryMonth] = useState(new Date().toISOString().slice(0, 7));

  useEffect(() => { fetchUsers(); fetchHistory(); }, []);
  useEffect(() => { fetchHistory(); }, [historyMonth]);

  const fetchUsers = () => {
    fetch(`${API_URL}/users`).then(r => r.json()).then(d => {
      setUsers(d);
      const sel = {}; d.forEach(u => sel[u.id] = false);
      setSelectedUsers(sel);
    });
  };

  const fetchHistory = () => fetch(`${API_URL}/history?month=${historyMonth}`).then(r => r.json()).then(setHistory);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userIds = Object.keys(selectedUsers).filter(id => selectedUsers[id]).map(Number);
    if (!userIds.length) return alert("Select someone!");
    
    await fetch(`${API_URL}/entry`, {
      method: "POST",
      body: JSON.stringify({ date, meal_type: mealType, price: Number(price), userIds })
    });

    showToast("Entry Saved Successfully!");
    
    // Reset Form (Keep Date/Meal)
    setPrice("100"); 
    setSelectedUsers(prev => { 
      const reset = {}; Object.keys(prev).forEach(k => reset[k] = false); return reset;
    });
    fetchHistory();
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // <--- CRITICAL: Prevents triggering the Copy action
    if(confirm("Delete this entry? This will remove costs for all included members.")) {
      await fetch(`${API_URL}/entry`, { method: "DELETE", body: JSON.stringify({ id }) });
      fetchHistory();
    }
  };

  // --- NEW: Copy Function ---
  const handleCopy = (item) => {
    const text = `${item.date} - ${item.meal_type} (₹${item.price}): ${item.names}`;
    navigator.clipboard.writeText(text);
    showToast("Copied to Clipboard!");
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="in" exit="out">
      
      {/* Toast Popup (Dynamic Message) */}
      <AnimatePresence>
        {toastMsg && <SuccessToast message={toastMsg} />}
      </AnimatePresence>

      {/* Tabs */}
      <div style={{display:'flex', gap:'10px', marginBottom:'20px'}}>
        {[
            {id:'entry', icon:<PlusCircle size={18}/>, label:'Entry'},
            {id:'ledger', icon:<Calendar size={18}/>, label:'Ledger'},
            {id:'team', icon:<Users size={18}/>, label:'Team'}
        ].map(tab => (
            <button 
                key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{
                    flex:1, padding:'12px', borderRadius:'12px', border:'none', cursor:'pointer',
                    background: activeTab === tab.id ? '#7000ff' : 'rgba(255,255,255,0.05)',
                    color: activeTab === tab.id ? 'white' : 'rgba(255,255,255,0.6)',
                    display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', fontWeight:'600', transition:'0.3s'
                }}
            >
                {tab.icon} {tab.label}
            </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: ENTRY */}
        {activeTab === 'entry' && (
            <motion.div key="entry" initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:20}}>
                <GlassCard>
                    <h2 style={{margin:'0 0 20px 0', fontSize:'1.5rem'}}>New Entry</h2>
                    <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:'16px'}}>
                        {/* Date */}
                        <div style={{position:'relative'}}>
                             <label style={{position:'absolute', top:'-10px', left:'12px', background:'#1a1c2e', padding:'0 5px', fontSize:'0.75rem', color:'#a0a0b0', zIndex:10}}>Date</label>
                             <GlassInput type="date" value={date} onChange={e=>setDate(e.target.value)} icon={<Calendar size={18}/>} style={{paddingLeft:'48px', marginBottom:0}} />
                        </div>
                        {/* Meal */}
                        <div style={{position:'relative'}}>
                             <label style={{position:'absolute', top:'-10px', left:'12px', background:'#1a1c2e', padding:'0 5px', fontSize:'0.75rem', color:'#a0a0b0', zIndex:10}}>Meal</label>
                             <GlassSelect icon={<Utensils size={18}/>} value={mealType} onChange={e=>setMealType(e.target.value)} options={["Breakfast", "Lunch", "Dinner"]} />
                        </div>
                        {/* Price */}
                        <GlassInput type="number" value={price} onChange={e=>setPrice(e.target.value)} icon={<IndianRupee size={18}/>} placeholder="Price" style={{marginBottom:0}}/>

                        {/* User Grid */}
                        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginTop:'5px'}}>
                            {users.length === 0 ? <p style={{opacity:0.5, fontSize:'0.9rem'}}>No active members found.</p> : users.map(u => (
                                <motion.div 
                                    key={u.id} whileTap={{scale:0.98}}
                                    onClick={() => setSelectedUsers(p => ({...p, [u.id]: !p[u.id]}))}
                                    style={{
                                        padding:'15px', borderRadius:'12px', cursor:'pointer',
                                        background: selectedUsers[u.id] ? 'rgba(112, 0, 255, 0.3)' : 'rgba(255,255,255,0.05)',
                                        border: selectedUsers[u.id] ? '1px solid #7000ff' : '1px solid transparent',
                                        display:'flex', alignItems:'center', justifyContent:'space-between', transition:'0.2s'
                                    }}
                                >
                                    <span style={{fontWeight:'500'}}>{u.name}</span>
                                    {selectedUsers[u.id] && <Check size={16} color="#ae00ff" />}
                                </motion.div>
                            ))}
                        </div>
                        <GradientBtn onClick={() => {}}><PlusCircle size={20}/> Save Entry</GradientBtn>
                    </form>
                </GlassCard>
            </motion.div>
        )}

        {/* TAB 2: LEDGER (With Copy Feature) */}
        {activeTab === 'ledger' && (
            <motion.div key="ledger" initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:20}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'15px'}}>
                    <h3 style={{margin:0, opacity:0.8}}>Transactions</h3>
                    <GlassInput type="month" value={historyMonth} onChange={e=>setHistoryMonth(e.target.value)} style={{width:'auto', padding:'8px 12px', marginBottom:0, fontSize:'0.9rem'}} />
                </div>

                <div style={{paddingBottom:'80px'}}>
                    {history.length === 0 ? <div style={{textAlign:'center', opacity:0.5, padding:'40px'}}>No records found</div> : 
                        history.map((item, i) => (
                        <motion.div 
                            key={item.id} 
                            whileTap={{ scale: 0.98 }} // Add tap animation
                            onClick={() => handleCopy(item)} // <--- CLICK TO COPY
                            style={{ cursor: 'pointer' }}
                        >
                            <GlassCard delay={i * 0.05}>
                                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                                    <div>
                                        <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'6px'}}>
                                            <span style={{fontWeight:'bold', fontSize:'1.1rem'}}>{item.meal_type}</span>
                                            <span style={{fontSize:'0.8rem', opacity:0.6, background:'rgba(255,255,255,0.1)', padding:'2px 6px', borderRadius:'4px'}}>
                                                {new Date(item.date).getDate()} {new Date(item.date).toLocaleString('default', { month: 'short' })}
                                            </span>
                                        </div>
                                        {/* Names (Will wrap automatically if long) */}
                                        <div style={{fontSize:'0.85rem', color:'#a0a0b0', lineHeight:'1.4', display:'flex', alignItems:'flex-start', gap:'6px'}}>
                                            <User size={14} style={{marginTop:'2px', flexShrink:0}}/>
                                            {item.names}
                                        </div>
                                    </div>
                                    <div style={{textAlign:'right'}}>
                                        <div style={{fontWeight:'bold', color:'#ae00ff', fontSize:'1.1rem'}}>₹{item.price}</div>
                                        {/* Delete Button (Stops Propagation) */}
                                        <button 
                                            onClick={(e)=>handleDelete(e, item.id)} 
                                            style={{background:'none', border:'none', color:'#ff4757', padding:'8px', marginTop:'4px', cursor:'pointer', opacity:0.7, zIndex: 10}}
                                        >
                                            <Trash2 size={18}/>
                                        </button>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                        ))
                    }
                </div>
            </motion.div>
        )}

        {/* TAB 3: TEAM */}
        {activeTab === 'team' && (
            <motion.div key="team" initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:20}}>
                <MemberManager />
            </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  );
}

// --- COMPONENT: Member Dashboard ---
function MemberDashboard({ user }) {
  const [history, setHistory] = useState([]);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [filter, setFilter] = useState("All"); // All, Breakfast, Lunch, Dinner

  useEffect(() => {
    fetch(`${API_URL}/history?userId=${user.id}&month=${month}`)
      .then(r => r.json())
      .then(setHistory);
  }, [user.id, month]);

  // 1. Calculate Stats
  const stats = history.reduce((acc, item) => {
    acc.totalCost += item.price;
    acc[item.meal_type] = (acc[item.meal_type] || 0) + 1;
    return acc;
  }, { totalCost: 0, Breakfast: 0, Lunch: 0, Dinner: 0 });

  // 2. Filter & Group Data by Date
  const filteredHistory = history.filter(h => filter === "All" || h.meal_type === filter);
  
  // Grouping: { "2023-10-15": [Entry, Entry], "2023-10-14": [Entry] }
  const groupedHistory = filteredHistory.reduce((groups, item) => {
    const date = item.date;
    if (!groups[date]) groups[date] = [];
    groups[date].push(item);
    return groups;
  }, {});

  return (
    <motion.div variants={pageVariants} initial="initial" animate="in">
      
      {/* 1. Month Selector & Total */}
      <GlassCard>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
           <div>
              <label style={{opacity:0.7, fontSize:'0.85rem'}}>Current Bill</label>
              <div style={{fontSize:'2rem', fontWeight:'bold', color:'#ae00ff'}}>₹{stats.totalCost}</div>
           </div>
           <input 
             type="month" 
             value={month} 
             onChange={e=>setMonth(e.target.value)} 
             style={{background:'rgba(255,255,255,0.1)', border:'none', color:'white', padding:'8px', borderRadius:'8px', outline:'none', fontFamily:'inherit'}}
           />
        </div>

        {/* Mini Stats Grid */}
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'8px', marginTop:'20px'}}>
           <div style={{background:'rgba(255,255,255,0.05)', padding:'10px', borderRadius:'12px', textAlign:'center'}}>
              <div style={{fontSize:'1.2rem'}}>☕</div>
              <div style={{fontSize:'0.8rem', opacity:0.7}}>Brekky</div>
              <div style={{fontWeight:'bold'}}>{stats.Breakfast}</div>
           </div>
           <div style={{background:'rgba(255,255,255,0.05)', padding:'10px', borderRadius:'12px', textAlign:'center'}}>
              <div style={{fontSize:'1.2rem'}}>🍛</div>
              <div style={{fontSize:'0.8rem', opacity:0.7}}>Lunch</div>
              <div style={{fontWeight:'bold'}}>{stats.Lunch}</div>
           </div>
           <div style={{background:'rgba(255,255,255,0.05)', padding:'10px', borderRadius:'12px', textAlign:'center'}}>
              <div style={{fontSize:'1.2rem'}}>🍲</div>
              <div style={{fontSize:'0.8rem', opacity:0.7}}>Dinner</div>
              <div style={{fontWeight:'bold'}}>{stats.Dinner}</div>
           </div>
        </div>
      </GlassCard>

      {/* 2. Filter Pills */}
      <div style={{display:'flex', gap:'10px', overflowX:'auto', paddingBottom:'10px', marginBottom:'10px'}}>
        {["All", "Breakfast", "Lunch", "Dinner"].map(f => (
           <motion.button
             key={f}
             whileTap={{scale:0.95}}
             onClick={() => setFilter(f)}
             style={{
               background: filter === f ? '#7000ff' : 'rgba(255,255,255,0.1)',
               border: filter === f ? '1px solid #ae00ff' : '1px solid transparent',
               color: 'white',
               padding:'8px 16px', borderRadius:'20px', whiteSpace:'nowrap', cursor:'pointer'
             }}
           >
             {f}
           </motion.button>
        ))}
      </div>

      {/* 3. Grouped History List */}
      <div style={{paddingBottom:'80px'}}>
        {Object.keys(groupedHistory).length === 0 ? (
           <div style={{textAlign:'center', opacity:0.5, marginTop:'40px'}}>No records found</div>
        ) : (
           Object.keys(groupedHistory).map((date, i) => (
             <motion.div 
               key={date} 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.05 }}
               style={{marginBottom:'20px'}}
             >
               {/* Date Header */}
               <div style={{opacity:0.6, fontSize:'0.9rem', marginBottom:'8px', paddingLeft:'5px'}}>
                 {new Date(date).toLocaleDateString('en-US', {weekday:'short', day:'numeric', month:'short'})}
               </div>

               {/* Entries for that Date */}
               {groupedHistory[date].map(item => (
                  <GlassCard key={item.id}>
                    <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0'}}>
                       <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                          <div style={{
                             fontSize:'1.2rem', 
                             background: item.meal_type === 'Lunch' ? 'rgba(255, 165, 0, 0.2)' : item.meal_type === 'Dinner' ? 'rgba(112, 0, 255, 0.2)' : 'rgba(0, 255, 127, 0.1)',
                             width:'40px', height:'40px', display:'flex', alignItems:'center', justifyContent:'center', borderRadius:'10px'
                          }}>
                            {item.meal_type === 'Breakfast' ? '☕' : item.meal_type === 'Lunch' ? '🍛' : '🍲'}
                          </div>
                          <div>
                             <div style={{fontWeight:'600'}}>{item.meal_type}</div>
                             <div style={{fontSize:'0.8rem', opacity:0.5}}>Recorded by Admin</div>
                          </div>
                       </div>
                       <div style={{fontWeight:'bold', fontSize:'1.1rem'}}>₹{item.price}</div>
                    </div>
                  </GlassCard>
               ))}
             </motion.div>
           ))
        )}
      </div>

    </motion.div>
  );
}

// --- MAIN APP ---
function App() {
  const [user, setUser] = useState(null);
  const [creds, setCreds] = useState({ name: '', pass: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/login`, { method: "POST", body: JSON.stringify({ name: creds.name, password: creds.pass }) });
    const data = await res.json();
    if(res.ok) setUser(data.user);
    else alert(data.error);
  };

  return (
    <AnimatePresence mode="wait">
      {!user ? (
        <motion.div key="login" variants={pageVariants} initial="initial" animate="in" exit="out" style={{marginTop:'50px'}}>
          <div style={{textAlign:'center', marginBottom:'40px'}}>
            <h1 style={{fontSize:'2.5rem', marginBottom:'10px'}}>🍱</h1>
            <h1 style={{margin:0}}>Tiffin Tracker</h1>
            <p style={{opacity:0.6}}>Internal Expense Manager</p>
          </div>
          <GlassCard>
            <form onSubmit={handleLogin}>
              <GlassInput icon={<User size={18}/>} placeholder="Username" value={creds.name} onChange={e=>setCreds({...creds, name:e.target.value})} />
              <GlassInput icon={<Lock size={18}/>} type="password" placeholder="Password" value={creds.pass} onChange={e=>setCreds({...creds, pass:e.target.value})} />
              <GradientBtn onClick={()=>{}}>Login to Dashboard</GradientBtn>
            </form>
          </GlassCard>
        </motion.div>
      ) : (
        <motion.div key="dashboard">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
            <div>
              <div style={{opacity:0.6, fontSize:'0.9rem'}}>Welcome back,</div>
              <div style={{fontWeight:'bold', fontSize:'1.2rem'}}>{user.name}</div>
            </div>
            <motion.button whileTap={tap} onClick={()=>setUser(null)} style={{background:'rgba(255,71,87,0.1)', color:'#ff4757', border:'none', padding:'10px', borderRadius:'12px', cursor:'pointer'}}>
              <LogOut size={20}/>
            </motion.button>
          </div>
          {user.role === 'admin' ? <AdminDashboard /> : <MemberDashboard user={user} />}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;