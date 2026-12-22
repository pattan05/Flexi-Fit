/**
 * FlexiFit Core Database Engine (db.js)
 * Unified localStorage persistence for Auth, Plan Locking, Session Credits,
 * Client-to-Trainer Requests/Issues & Reverts, Appointments, Form Reviews, and Files Vault.
 */

const DB_KEY = "FLEXIFIT_DATABASE";
const AUTH_KEY = "FLEXIFIT_AUTH";
const CREATED_PROFILE_KEY = "FLEXIFIT_CREATED_PROFILE";

const PLAN_CONFIG = {
    basic: { key: "basic", label: "BASIC TIER", shortLabel: "BASIC PLAN", price: "₹1,499", limit: 5 },
    pro: { key: "pro", label: "PRO TIER", shortLabel: "PRO PLAN", price: "₹3,999", limit: 15 },
    elite: { key: "elite", label: "ELITE TIER", shortLabel: "ELITE PLAN", price: "₹8,999", limit: null }
};

function normalizePlanKey(plan) {
    const p = String(plan || "pro").toLowerCase();
    if (p.includes("basic")) return "basic";
    if (p.includes("elite")) return "elite";
    return "pro";
}

// Seed Default Accounts Definition
const SEED_USERS = [
    {
        id: "c_1",
        role: "client",
        name: "Rahul Sharma",
        email: "client@flexifit.com",
        password: "client123",
        plan: "pro",
        planLocked: false,
        sessionsUsed: 2,
        focus: "Strength & Deadlift PR",
        adherence: "100% (4 of 4 Done)",
        days: ["done", "done", "rest", "done", "done", "today", "rest"]
    },
    {
        id: "c_2",
        role: "client",
        name: "Ananya Patel",
        email: "ananya.p@example.com",
        password: "client123",
        plan: "elite",
        planLocked: true,
        sessionsUsed: 6,
        focus: "Squat Form & Glute Hypertrophy",
        adherence: "80% (3 of 4 Done)",
        days: ["done", "rest", "done", "missed", "done", "today", "rest"]
    },
    {
        id: "c_3",
        role: "client",
        name: "Siddharth Rao",
        email: "siddharth.r@example.com",
        password: "client123",
        plan: "pro",
        planLocked: true,
        sessionsUsed: 4,
        focus: "Upper Body Mass & Shoulder Rehab",
        adherence: "66% (2 of 3 Done)",
        days: ["done", "missed", "rest", "done", "rest", "today", "rest"]
    },
    {
        id: "c_4",
        role: "client",
        name: "Pooja Hegde",
        email: "pooja.h@example.com",
        password: "client123",
        plan: "elite",
        planLocked: true,
        sessionsUsed: 8,
        focus: "Competition Powerlifting Prep",
        adherence: "100% (5 of 5 Done)",
        days: ["done", "done", "done", "done", "done", "today", "rest"]
    },
    {
        id: "c_5",
        role: "client",
        name: "Karan Mehta",
        email: "karan.m@example.com",
        password: "client123",
        plan: "basic",
        planLocked: true,
        sessionsUsed: 2,
        focus: "Foundation Posture & Mobility",
        adherence: "50% (1 of 2 Done)",
        days: ["missed", "rest", "done", "rest", "rest", "today", "rest"]
    },
    {
        id: "t_1",
        role: "trainer",
        name: "Vikram Singh",
        email: "trainer@flexifit.com",
        password: "trainer123",
        stats: "Hypertrophy & Strength",
        img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&q=80"
    },
    {
        id: "admin_1",
        role: "admin",
        name: "Pattan (Admin)",
        email: "admin@flexifit.com",
        password: "admin123"
    }
];

const SEED_REQUESTS = [
    {
        id: 501,
        clientId: "c_3",
        clientName: "Siddharth Rao",
        clientEmail: "siddharth.r@example.com",
        clientPlan: "pro",
        trainerId: "t_1",
        category: "Pain / Injury Issue",
        subject: "Left shoulder pinching on overhead press",
        message: "Coach, I noticed a mild pinch in my front left deltoid during my 50kg military press set. Should I switch to landmine press this week?",
        attachmentName: "",
        attachmentFileId: null,
        createdAt: "Today at 11:20 AM",
        status: "OPEN",
        trainerReply: "",
        repliedAt: "",
        trainerName: ""
    },
    {
        id: 502,
        clientId: "c_5",
        clientName: "Karan Mehta",
        clientEmail: "karan.m@example.com",
        clientPlan: "basic",
        trainerId: "t_1",
        category: "Schedule / Session Change",
        subject: "Reschedule Friday live call slot",
        message: "Can we move Friday's live call session to Saturday morning 10:00 AM IST? I have a work travel conflict.",
        attachmentName: "",
        attachmentFileId: null,
        createdAt: "Yesterday at 06:40 PM",
        status: "REPLIED",
        trainerReply: "Approved! Your live call slot has been shifted to Saturday 10:00 AM IST. Keep following the mobility warmup before our call.",
        repliedAt: "Yesterday at 07:05 PM",
        trainerName: "Coach Vikram Singh"
    }
];

const SEED_FILES = [
    {
        id: 701,
        ownerId: "t_1",
        ownerName: "Coach Vikram Singh",
        ownerRole: "trainer",
        targetClientId: "all",
        title: "4-Day Hypertrophy Progression Split",
        fileName: "FlexiFit_Hypertrophy_Split_Guide.txt",
        fileType: "text/plain",
        fileSize: 642,
        category: "Workout Protocol",
        textContent:
`FLEXIFIT HYPERTROPHY PROGRESSION PROTOCOL (4-DAY UPPER/LOWER)
===============================================================
Lead Coach: Vikram Singh

DAY 1 - UPPER STRENGTH & HYPERTROPHY
- Barbell Bench Press: 4 sets x 6-8 reps @ RPE 8
- Weighted Pull-Ups: 4 sets x 8-10 reps
- Incline Dumbbell Press: 3 sets x 10-12 reps
- Chest-Supported Row: 3 sets x 12 reps

DAY 2 - LOWER POWER & POSTERIOR CHAIN
- Barbell Back Squat: 4 sets x 5-8 reps (Below Parallel)
- Romanian Deadlift: 3 sets x 8-10 reps
- Bulgarian Split Squat: 3 sets x 10/leg
- Standing Calf Raises: 4 sets x 15 reps

PROGRESSION RULE:
When you hit the top of the rep range on all working sets with clean form, increase load by 2.5 kg next week.`,
        dataUrl: "",
        uploadedAt: "Oct 04, 10:00 AM"
    },
    {
        id: 702,
        ownerId: "t_1",
        ownerName: "Coach Vikram Singh",
        ownerRole: "trainer",
        targetClientId: "all",
        title: "Macro & Volume Auto-Calculator Script",
        fileName: "flexifit_macro_calc.js",
        fileType: "application/javascript",
        fileSize: 518,
        category: "Code / Config",
        textContent:
`// FlexiFit Dynamic Macronutrient Calculator Utility
function calculateTargets(weightKg, goal = 'hypertrophy', activity = 'high') {
  const mult = activity === 'moderate' ? 1.4 : activity === 'elite' ? 1.8 : 1.6;
  const baseCalories = Math.round(weightKg * 24 * mult);
  const calories = goal === 'hypertrophy'
    ? Math.round(baseCalories * 1.15)
    : goal === 'fatloss'
      ? Math.round(baseCalories * 0.8)
      : baseCalories;

  const proteinG = Math.round(weightKg * 2.2);
  const fatsG = Math.round((calories * 0.25) / 9);
  const carbsG = Math.max(0, Math.round((calories - (proteinG * 4 + fatsG * 9)) / 4));

  return { calories, proteinG, carbsG, fatsG };
}

console.log(calculateTargets(72, 'hypertrophy', 'high'));`,
        dataUrl: "",
        uploadedAt: "Oct 04, 12:30 PM"
    }
];

// Default DB Schema & Seed Sync
const initDB = () => {
    let dbRaw = localStorage.getItem(DB_KEY);
    let db = null;
    try {
        db = dbRaw ? JSON.parse(dbRaw) : null;
    } catch (e) {
        db = null;
    }

    if (!db) {
        db = {
            users: JSON.parse(JSON.stringify(SEED_USERS)),
            relationships: [
                { clientId: "c_1", trainerId: "t_1", assignedAt: new Date().toISOString() },
                { clientId: "c_2", trainerId: "t_1", assignedAt: new Date().toISOString() },
                { clientId: "c_3", trainerId: "t_1", assignedAt: new Date().toISOString() },
                { clientId: "c_4", trainerId: "t_1", assignedAt: new Date().toISOString() },
                { clientId: "c_5", trainerId: "t_1", assignedAt: new Date().toISOString() }
            ],
            formReviews: [
                {
                    id: 101,
                    clientId: "c_1",
                    clientName: "Rahul Sharma",
                    trainerId: "t_1",
                    exercise: "Conventional Deadlift 140kg",
                    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
                    messageNote: "Coach, checking my lumbar neutrality during lockout.",
                    submittedAt: "Today at 10:15 AM",
                    status: "PENDING",
                    reply: ""
                }
            ],
            clientRequests: JSON.parse(JSON.stringify(SEED_REQUESTS)),
            sharedFiles: JSON.parse(JSON.stringify(SEED_FILES)),
            appointments: [
                {
                    id: 201,
                    clientId: "c_1",
                    clientName: "Rahul Sharma",
                    trainerId: "t_1",
                    trainerName: "Vikram Singh",
                    mode: "Online Live Call Session",
                    date: "2026-10-06",
                    time: "06:00 PM - 07:00 PM IST",
                    focus: "Hypertrophy & Strength Scaling",
                    notes: "Routine progression review",
                    status: "CONFIRMED",
                    bookedAt: "Today at 09:00 AM"
                }
            ],
            systemSettings: {
                authSplashImage: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80"
            }
        };
        localStorage.setItem(DB_KEY, JSON.stringify(db));
    } else {
        let updated = false;
        if (!Array.isArray(db.users)) { db.users = []; updated = true; }
        if (!Array.isArray(db.relationships)) { db.relationships = []; updated = true; }
        if (!Array.isArray(db.formReviews)) { db.formReviews = []; updated = true; }
        if (!Array.isArray(db.clientRequests)) { db.clientRequests = JSON.parse(JSON.stringify(SEED_REQUESTS)); updated = true; }
        if (!Array.isArray(db.sharedFiles)) { db.sharedFiles = JSON.parse(JSON.stringify(SEED_FILES)); updated = true; }
        if (!Array.isArray(db.appointments)) { db.appointments = []; updated = true; }

        SEED_USERS.forEach(seed => {
            const idx = db.users.findIndex(u => u.email && u.email.toLowerCase() === seed.email.toLowerCase());
            if (idx === -1) {
                db.users.push(JSON.parse(JSON.stringify(seed)));
                updated = true;
            } else {
                db.users[idx].password = seed.password;
                db.users[idx].role = seed.role;
                if (!db.users[idx].plan && seed.plan) db.users[idx].plan = seed.plan;
                if (typeof db.users[idx].sessionsUsed !== "number" && typeof seed.sessionsUsed === "number") {
                    db.users[idx].sessionsUsed = seed.sessionsUsed;
                }
                if (!db.users[idx].focus && seed.focus) db.users[idx].focus = seed.focus;
                if (!db.users[idx].adherence && seed.adherence) db.users[idx].adherence = seed.adherence;
                if (!db.users[idx].days && seed.days) db.users[idx].days = seed.days;
                updated = true;
            }
        });

        if (updated) {
            localStorage.setItem(DB_KEY, JSON.stringify(db));
        }
    }
};

const getDB = () => {
    initDB();
    return JSON.parse(localStorage.getItem(DB_KEY));
};

const saveDB = (db) => {
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
        return true;
    } catch (e) {
        console.warn("FlexiDB storage save warning:", e);
        return false;
    }
};

// Execute init on load
initDB();

const FlexiDB = {
    PLAN_CONFIG,
    normalizePlanKey,

    getInitials: function(name) {
        return String(name || "FF")
            .trim()
            .split(/\s+/)
            .map(part => part[0] || "")
            .join("")
            .slice(0, 2)
            .toUpperCase() || "FF";
    },

    getCreatedProfileLock: function() {
        try {
            const raw = localStorage.getItem(CREATED_PROFILE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    },

    setCreatedProfileLock: function(profile) {
        if (!profile) {
            localStorage.removeItem(CREATED_PROFILE_KEY);
            return;
        }
        localStorage.setItem(CREATED_PROFILE_KEY, JSON.stringify(profile));
    },

    clearCreatedProfileLock: function() {
        localStorage.removeItem(CREATED_PROFILE_KEY);
    },

    registerUser: function(role, name, email, password, chosenPlan = "pro", autoLogin = false) {
        const db = getDB();
        const cleanEmail = String(email || "").trim().toLowerCase();
        const cleanName = String(name || "").trim();
        const cleanPass = String(password || "").trim();
        const planKey = normalizePlanKey(chosenPlan);

        if (!cleanName || !cleanEmail || !cleanPass) {
            return { error: "Full name, email, and password are required." };
        }

        if (db.users.find(u => u.email.toLowerCase() === cleanEmail)) {
            return { error: "Email is already registered. Please sign in or use a different email." };
        }

        const newUser = {
            id: (role === "trainer" ? "t_" : role === "admin" ? "admin_" : "c_") + Date.now(),
            role: role,
            name: cleanName,
            email: cleanEmail,
            password: cleanPass,
            plan: role === "client" ? planKey : "elite",
            planLocked: role === "client",
            sessionsUsed: 0,
            focus: role === "client" ? "Personalized Strength & Conditioning" : "Coaching Architecture",
            adherence: "100% (New Member)",
            days: ["today", "rest", "rest", "rest", "rest", "rest", "rest"]
        };

        db.users.push(newUser);

        if (role === "client") {
            const trainers = db.users.filter(u => u.role === "trainer");
            const assignedTrainer = trainers[0] || { id: "t_1" };
            db.relationships.push({
                clientId: newUser.id,
                trainerId: assignedTrainer.id,
                assignedAt: new Date().toISOString()
            });
            localStorage.setItem("flexifit_plan", planKey);
        }

        saveDB(db);

        // Save single-profile login lock so auth.html displays only this created profile's login screen & plan
        this.setCreatedProfileLock({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            plan: newUser.plan,
            planLocked: newUser.planLocked
        });

        if (autoLogin) {
            this.loginUser(cleanEmail, cleanPass);
        }
        return { success: true, user: newUser };
    },

    loginUser: function(email, password) {
        let db = getDB();
        let cleanEmail = String(email || "").trim().toLowerCase();
        let cleanPass = String(password || "").trim();
        let cleanPassLower = cleanPass.toLowerCase();

        // Support role shortcuts (client, trainer, admin)
        if (cleanEmail === "client" || cleanEmail === "client deck") cleanEmail = "client@flexifit.com";
        if (cleanEmail === "trainer" || cleanEmail === "trainer terminal") cleanEmail = "trainer@flexifit.com";
        if (cleanEmail === "admin" || cleanEmail === "admin hub") cleanEmail = "admin@flexifit.com";

        let user = db.users.find(u =>
            u.email.toLowerCase() === cleanEmail &&
            (u.password === cleanPass || u.password.toLowerCase() === cleanPassLower)
        );

        // Fallback matching for seed accounts
        if (!user) {
            const seedMatch = SEED_USERS.find(s => s.email.toLowerCase() === cleanEmail);
            if (seedMatch) {
                const isPasswordValid =
                    cleanPassLower === seedMatch.password.toLowerCase() ||
                    cleanPassLower === seedMatch.role.toLowerCase() + "123" ||
                    cleanPassLower === "123456" ||
                    cleanPassLower === "password";

                if (isPasswordValid) {
                    const uIdx = db.users.findIndex(u => u.email.toLowerCase() === cleanEmail);
                    if (uIdx !== -1) {
                        db.users[uIdx] = { ...db.users[uIdx], ...seedMatch };
                        user = db.users[uIdx];
                    } else {
                        db.users.push(JSON.parse(JSON.stringify(seedMatch)));
                        user = seedMatch;
                    }
                    saveDB(db);
                }
            }
        }

        if (user) {
            if (user.role === "client") {
                const pKey = normalizePlanKey(user.plan || localStorage.getItem("flexifit_plan") || "pro");
                user.plan = pKey;
                localStorage.setItem("flexifit_plan", pKey);
            }
            localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            return { success: true, user: user };
        } else {
            return { error: "Invalid credentials. Check your email & password and try again." };
        }
    },

    logoutUser: function() {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = "auth.html";
    },

    getAuthUser: function() {
        const userStr = localStorage.getItem(AUTH_KEY);
        if (!userStr) return null;
        try {
            const parsed = JSON.parse(userStr);
            if (!parsed || !parsed.email) return null;
            const db = getDB();
            const fresh = db.users.find(u => u.id === parsed.id || (u.email && u.email.toLowerCase() === parsed.email.toLowerCase()));
            if (fresh) {
                const merged = { ...parsed, ...fresh };
                localStorage.setItem(AUTH_KEY, JSON.stringify(merged));
                return merged;
            }
            return parsed;
        } catch (e) {
            return null;
        }
    },

    updateUserPlan: function(userId, newPlan, lockPlan = true) {
        const db = getDB();
        const planKey = normalizePlanKey(newPlan);
        const user = db.users.find(u => u.id === userId);
        if (user) {
            user.plan = planKey;
            user.planLocked = lockPlan;
            saveDB(db);
            const auth = this.getAuthUser();
            if (auth && auth.id === user.id) {
                localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            }
        }
        localStorage.setItem("flexifit_plan", planKey);
        return planKey;
    },

    // --- SESSION CREDITS & REMAINING SESSIONS TRACKING ---
    getClientSessionStats: function(clientId, tierOverride = null) {
        const db = getDB();
        const auth = this.getAuthUser();
        const targetId = clientId || (auth && auth.role === "client" ? auth.id : "c_1");
        const user = db.users.find(u => u.id === targetId);
        const planKey = normalizePlanKey(tierOverride || (user && user.plan) || localStorage.getItem("flexifit_plan") || "pro");
        const cfg = PLAN_CONFIG[planKey] || PLAN_CONFIG.pro;
        const used = user && typeof user.sessionsUsed === "number" ? user.sessionsUsed : 0;

        if (cfg.limit === null) {
            return {
                clientId: targetId,
                planKey,
                planLabel: cfg.label,
                limit: null,
                used,
                remaining: "Unlimited",
                isUnlimited: true,
                remainingText: `Unlimited (${used} Used)`
            };
        }

        const remaining = Math.max(0, cfg.limit - used);
        return {
            clientId: targetId,
            planKey,
            planLabel: cfg.label,
            limit: cfg.limit,
            used,
            remaining,
            isUnlimited: false,
            remainingText: `${remaining} / ${cfg.limit} Left`
        };
    },

    consumeClientSession: function(clientId, tierOverride = null) {
        const db = getDB();
        const auth = this.getAuthUser();
        const targetId = clientId || (auth && auth.role === "client" ? auth.id : "c_1");
        const user = db.users.find(u => u.id === targetId);
        const planKey = normalizePlanKey(tierOverride || (user && user.plan) || localStorage.getItem("flexifit_plan") || "pro");
        const cfg = PLAN_CONFIG[planKey] || PLAN_CONFIG.pro;
        const currentUsed = user && typeof user.sessionsUsed === "number" ? user.sessionsUsed : 0;

        if (cfg.limit !== null && currentUsed >= cfg.limit) {
            return {
                success: false,
                error: `${cfg.shortLabel} session limit reached (${cfg.limit} of ${cfg.limit} sessions used).`,
                stats: this.getClientSessionStats(targetId, planKey)
            };
        }

        if (user) {
            user.sessionsUsed = currentUsed + 1;
            saveDB(db);
            if (auth && auth.id === user.id) {
                localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            }
        }

        return {
            success: true,
            stats: this.getClientSessionStats(targetId, planKey)
        };
    },

    refundClientSession: function(clientId, tierOverride = null) {
        const db = getDB();
        const auth = this.getAuthUser();
        const targetId = clientId || (auth && auth.role === "client" ? auth.id : "c_1");
        const user = db.users.find(u => u.id === targetId);
        const planKey = normalizePlanKey(tierOverride || (user && user.plan) || localStorage.getItem("flexifit_plan") || "pro");

        if (user && typeof user.sessionsUsed === "number" && user.sessionsUsed > 0) {
            user.sessionsUsed -= 1;
            saveDB(db);
            if (auth && auth.id === user.id) {
                localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            }
        }
        return { success: true, stats: this.getClientSessionStats(targetId, planKey) };
    },

    grantBonusSession: function(clientId) {
        return this.refundClientSession(clientId);
    },

    getTrainerClientsRoster: function(trainerId = "t_1") {
        const db = getDB();
        const clients = db.users.filter(u => u.role === "client");
        return clients.map(c => {
            const stats = this.getClientSessionStats(c.id, c.plan);
            return {
                ...c,
                initials: this.getInitials(c.name),
                planKey: stats.planKey,
                planLabel: stats.planLabel,
                sessionsLimit: stats.limit,
                sessionsUsed: stats.used,
                sessionsRemaining: stats.remaining,
                isUnlimited: stats.isUnlimited,
                remainingText: stats.remainingText,
                focus: c.focus || "Personalized Strength & Conditioning",
                adherence: c.adherence || "100% (Active)",
                days: c.days || ["done", "done", "rest", "today", "rest", "rest", "rest"]
            };
        });
    },

    getClientTrainer: function(clientId) {
        const db = getDB();
        const rel = db.relationships.find(r => r.clientId === clientId);
        if (!rel) return { id: "t_1", name: "Vikram Singh", stats: "Hypertrophy & Strength" };
        return db.users.find(u => u.id === rel.trainerId) || { id: "t_1", name: "Vikram Singh", stats: "Hypertrophy & Strength" };
    },

    getTrainerClients: function(trainerId) {
        const db = getDB();
        const rels = db.relationships.filter(r => r.trainerId === trainerId);
        return rels.map(r => db.users.find(u => u.id === r.clientId)).filter(c => c !== undefined);
    },

    // --- CLIENT REQUESTS & ISSUES (CLIENT <-> TRAINER REVERT ENGINE) ---
    submitClientRequest: function(payload) {
        const db = getDB();
        if (!db.clientRequests) db.clientRequests = [];
        const auth = this.getAuthUser();
        const clientId = payload.clientId || (auth ? auth.id : "c_1");
        const clientName = payload.clientName || (auth ? auth.name : "Rahul Sharma");
        const clientEmail = payload.clientEmail || (auth ? auth.email : "client@flexifit.com");
        const clientPlan = normalizePlanKey(payload.clientPlan || (auth ? auth.plan : localStorage.getItem("flexifit_plan") || "pro"));

        const newReq = {
            id: Date.now(),
            clientId,
            clientName,
            clientEmail,
            clientPlan,
            trainerId: payload.trainerId || "t_1",
            category: payload.category || "Form / Technique Issue",
            subject: (payload.subject || "").trim() || "Coaching Support Request",
            message: (payload.message || "").trim(),
            attachmentName: payload.attachmentName || "",
            attachmentFileId: payload.attachmentFileId || null,
            createdAt: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
            status: "OPEN",
            trainerReply: "",
            repliedAt: "",
            trainerName: ""
        };

        db.clientRequests.unshift(newReq);
        saveDB(db);
        return newReq;
    },

    getRequestsForClient: function(clientId) {
        const db = getDB();
        const auth = this.getAuthUser();
        const targetId = clientId || (auth ? auth.id : "c_1");
        const list = db.clientRequests || [];
        return list.filter(r => r.clientId === targetId);
    },

    getRequestsForTrainer: function(trainerId = "t_1") {
        const db = getDB();
        return db.clientRequests || [];
    },

    replyToClientRequest: function(requestId, replyText, trainerName = "Coach Vikram Singh", newStatus = "REPLIED") {
        const db = getDB();
        if (!db.clientRequests) return { error: "No requests found." };
        const req = db.clientRequests.find(r => r.id === Number(requestId));
        if (!req) return { error: "Request ID not found." };

        req.trainerReply = String(replyText || "").trim();
        req.trainerName = trainerName;
        req.repliedAt = new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
        req.status = newStatus || "REPLIED";
        saveDB(db);
        return { success: true, request: req };
    },

    deleteClientRequest: function(requestId) {
        const db = getDB();
        if (!db.clientRequests) return { success: true };
        db.clientRequests = db.clientRequests.filter(r => r.id !== Number(requestId));
        saveDB(db);
        return { success: true };
    },

    // --- SHARED COACHING FILES VAULT (VIDEOS, DOCS, CODE, PDFS, IMAGES) ---
    addSharedFile: function(fileMeta) {
        const db = getDB();
        if (!db.sharedFiles) db.sharedFiles = [];

        const record = {
            id: Date.now(),
            ownerId: fileMeta.ownerId || "c_1",
            ownerName: fileMeta.ownerName || "Member",
            ownerRole: fileMeta.ownerRole || "client",
            targetClientId: fileMeta.targetClientId || "all",
            title: (fileMeta.title || fileMeta.fileName || "Uploaded File").trim(),
            fileName: fileMeta.fileName || "file.txt",
            fileType: fileMeta.fileType || "application/octet-stream",
            fileSize: Number(fileMeta.fileSize || 0),
            category: fileMeta.category || "Coaching File",
            textContent: fileMeta.textContent || "",
            dataUrl: fileMeta.dataUrl || "",
            uploadedAt: new Date().toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
        };

        db.sharedFiles.unshift(record);
        const saved = saveDB(db);
        if (!saved && record.dataUrl) {
            // If file dataUrl exceeded localStorage quota (e.g., very large video), keep metadata without large payload
            record.dataUrl = "";
            record.note = "Large file stored for current session (preview available locally).";
            saveDB(db);
        }
        return record;
    },

    getSharedFiles: function(clientId = null, role = "client") {
        const db = getDB();
        const files = db.sharedFiles || [];
        if (role === "trainer" || role === "admin" || !clientId) {
            return files;
        }
        return files.filter(f => f.ownerId === clientId || f.targetClientId === "all" || f.targetClientId === clientId);
    },

    getSharedFileById: function(fileId) {
        const db = getDB();
        return (db.sharedFiles || []).find(f => f.id === Number(fileId)) || null;
    },

    deleteSharedFile: function(fileId) {
        const db = getDB();
        if (!db.sharedFiles) return { success: true };
        db.sharedFiles = db.sharedFiles.filter(f => f.id !== Number(fileId));
        saveDB(db);
        return { success: true };
    },

    // --- VIDEO FORM REVIEW METHODS ---
    submitFormReview: function(clientId, clientName, exercise, videoUrl, messageNote) {
        const db = getDB();
        if (!db.formReviews) db.formReviews = [];

        const newReview = {
            id: Date.now(),
            clientId: clientId || "c_1",
            clientName: clientName || "Rahul Sharma",
            trainerId: "t_1",
            exercise: exercise || "Heavy Lift Execution",
            videoUrl: videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4",
            messageNote: messageNote || "Coach, please review my form and let me know if my positioning looks right!",
            submittedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: "PENDING",
            reply: ""
        };

        db.formReviews.unshift(newReview);
        saveDB(db);
        return newReview;
    },

    getFormReviewsForTrainer: function() {
        const db = getDB();
        return db.formReviews || [];
    },

    getFormReviewsForClient: function(clientId) {
        const db = getDB();
        const list = db.formReviews || [];
        if (!clientId) return list;
        return list.filter(r => r.clientId === clientId || r.clientId === "c_1");
    },

    replyToFormReview: function(reviewId, replyText, status = "REVIEWED") {
        const db = getDB();
        if (!db.formReviews) return { error: "No reviews found." };

        const review = db.formReviews.find(r => r.id === Number(reviewId));
        if (review) {
            review.status = status;
            review.reply = replyText;
            saveDB(db);
            return { success: true, review };
        }
        return { error: "Review ID not found." };
    },

    clearClientFormReviews: function(clientId) {
        const db = getDB();
        if (!db.formReviews) return { success: true };
        db.formReviews = db.formReviews.filter(r => r.clientId !== clientId && r.clientId !== "c_1");
        saveDB(db);
        return { success: true };
    },

    clearTrainerFormReviews: function() {
        const db = getDB();
        db.formReviews = [];
        saveDB(db);
        return { success: true };
    },

    deleteFormReview: function(reviewId) {
        const db = getDB();
        if (!db.formReviews) return { success: true };
        db.formReviews = db.formReviews.filter(r => r.id !== Number(reviewId));
        saveDB(db);
        return { success: true };
    },

    // --- APPOINTMENTS METHODS ---
    bookAppointment: function(data) {
        const db = getDB();
        if (!db.appointments) db.appointments = [];

        const newAppt = {
            id: Date.now(),
            clientId: data.clientId || "c_1",
            clientName: data.clientName || "Rahul Sharma",
            trainerId: data.trainerId || "t_1",
            trainerName: data.trainerName || "Vikram Singh",
            mode: data.mode || "Online Live Call Session",
            date: data.date || "2026-10-06",
            time: data.time || "10:00 AM IST",
            focus: data.focus || "Hypertrophy & Strength Scaling",
            notes: data.notes || "",
            status: "CONFIRMED",
            bookedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };

        db.appointments.unshift(newAppt);
        saveDB(db);
        return newAppt;
    },

    getAppointmentsForClient: function(clientId) {
        const db = getDB();
        const targetId = clientId || "c_1";
        return (db.appointments || []).filter(a => a.clientId === targetId);
    },

    getAppointmentsForTrainer: function() {
        const db = getDB();
        return db.appointments || [];
    },

    cancelAppointment: function(apptId) {
        const db = getDB();
        if (!db.appointments) return { success: true };
        db.appointments = db.appointments.filter(a => a.id !== Number(apptId));
        saveDB(db);
        return { success: true };
    }
};
