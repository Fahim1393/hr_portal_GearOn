// portal-features.js

// Initialize Users across departments
const initializeUsers = () => {
    const users = [
        // Leadership (4)
        { id: 'u1', name: 'Mr. Abu Noman Mohammad Talha', role: 'Managing Director', department: 'Leadership', email: 'md@gearon.com.bd', phone: '+880 1711-000001', bloodGroup: 'A+', approved: true, password: 'gn1982' },
        { id: 'u2', name: 'Jane Doe', role: 'CEO', department: 'Leadership', email: 'ceo@gearon.com.bd', phone: '+880 1711-000002', bloodGroup: 'B+', approved: true, password: 'gn4421' },
        { id: 'u3', name: 'John Smith', role: 'CBO', department: 'Leadership', email: 'cbo@gearon.com.bd', phone: '+880 1711-000003', bloodGroup: 'O+', approved: true, password: 'gn8892' },
        { id: 'u4', name: 'Alice Johnson', role: 'CTO', department: 'Leadership', email: 'cto@gearon.com.bd', phone: '+880 1711-000004', bloodGroup: 'AB+', approved: true, password: 'gn3301' },
        
        // R&D (5)
        { id: 'u5', name: 'R&D Member 1', role: 'R&D Engineer', department: 'R&D', email: 'rd1@gearon.com.bd', phone: '+880 1722-000001', bloodGroup: 'A+', approved: true, password: 'rd5512' },
        { id: 'u6', name: 'R&D Member 2', role: 'R&D Engineer', department: 'R&D', email: 'rd2@gearon.com.bd', phone: '+880 1722-000002', bloodGroup: 'B+', approved: true, password: 'rd7723' },
        { id: 'u7', name: 'R&D Member 3', role: 'R&D Engineer', department: 'R&D', email: 'rd3@gearon.com.bd', phone: '+880 1722-000003', bloodGroup: 'O-', approved: true, password: 'rd9901' },
        { id: 'u8', name: 'R&D Member 4', role: 'R&D Engineer', department: 'R&D', email: 'rd4@gearon.com.bd', phone: '+880 1722-000004', bloodGroup: 'A-', approved: true, password: 'rd1122' },
        { id: 'u9', name: 'R&D Member 5', role: 'R&D Engineer', department: 'R&D', email: 'rd5@gearon.com.bd', phone: '+880 1722-000005', bloodGroup: 'B-', approved: true, password: 'rd4433' },
        
        // Tech (6)
        { id: 'u10', name: 'Tech Member 1', role: 'Developer', department: 'Tech', email: 'tech1@gearon.com.bd', phone: '+880 1733-000001', bloodGroup: 'O+', approved: true, password: 'tc6671' },
        { id: 'u11', name: 'Tech Member 2', role: 'Developer', department: 'Tech', email: 'tech2@gearon.com.bd', phone: '+880 1733-000002', bloodGroup: 'A+', approved: true, password: 'tc8822' },
        { id: 'u12', name: 'Tech Member 3', role: 'Developer', department: 'Tech', email: 'tech3@gearon.com.bd', phone: '+880 1733-000003', bloodGroup: 'B+', approved: true, password: 'tc1103' },
        { id: 'u13', name: 'Tech Member 4', role: 'Developer', department: 'Tech', email: 'tech4@gearon.com.bd', phone: '+880 1733-000004', bloodGroup: 'O-', approved: true, password: 'tc9944' },
        { id: 'u14', name: 'Tech Member 5', role: 'Developer', department: 'Tech', email: 'tech5@gearon.com.bd', phone: '+880 1733-000005', bloodGroup: 'A-', approved: true, password: 'tc2255' },
        { id: 'u15', name: 'Tech Member 6', role: 'Developer', department: 'Tech', email: 'tech6@gearon.com.bd', phone: '+880 1733-000006', bloodGroup: 'B-', approved: true, password: 'tc7766' },
        
        // B2B (6)
        { id: 'u16', name: 'B2B Member 1', role: 'Sales Executive', department: 'B2B', email: 'b2b1@gearon.com.bd', phone: '+880 1744-000001', bloodGroup: 'O+', approved: true, password: 'bb8811' },
        { id: 'u17', name: 'B2B Member 2', role: 'Sales Executive', department: 'B2B', email: 'b2b2@gearon.com.bd', phone: '+880 1744-000002', bloodGroup: 'A+', approved: true, password: 'bb3322' },
        { id: 'u18', name: 'B2B Member 3', role: 'Sales Executive', department: 'B2B', email: 'b2b3@gearon.com.bd', phone: '+880 1744-000003', bloodGroup: 'B+', approved: true, password: 'bb1133' },
        { id: 'u19', name: 'B2B Member 4', role: 'Sales Executive', department: 'B2B', email: 'b2b4@gearon.com.bd', phone: '+880 1744-000004', bloodGroup: 'O-', approved: true, password: 'bb9944' },
        { id: 'u20', name: 'B2B Member 5', role: 'Sales Executive', department: 'B2B', email: 'b2b5@gearon.com.bd', phone: '+880 1744-000005', bloodGroup: 'A-', approved: true, password: 'bb2255' },
        { id: 'u21', name: 'B2B Member 6', role: 'Sales Executive', department: 'B2B', email: 'b2b6@gearon.com.bd', phone: '+880 1744-000006', bloodGroup: 'B-', approved: true, password: 'bb7766' },
        
        // Videography (2)
        { id: 'u22', name: 'Video Member 1', role: 'Videographer', department: 'Videography', email: 'vid1@gearon.com.bd', phone: '+880 1755-000001', bloodGroup: 'A+', approved: true, password: 'vi8811' },
        { id: 'u23', name: 'Video Member 2', role: 'Videographer', department: 'Videography', email: 'vid2@gearon.com.bd', phone: '+880 1755-000002', bloodGroup: 'B+', approved: true, password: 'vi2299' },
        
        // Design (3)
        { id: 'u24', name: 'Designer 1', role: 'Graphic Designer', department: 'Design', email: 'des1@gearon.com.bd', phone: '+880 1766-000001', bloodGroup: 'O+', approved: true, password: 'de1122' },
        { id: 'u25', name: 'Designer 2', role: 'Graphic Designer', department: 'Design', email: 'des2@gearon.com.bd', phone: '+880 1766-000002', bloodGroup: 'A+', approved: true, password: 'de3344' },
        { id: 'u26', name: 'Designer 3', role: 'Graphic Designer', department: 'Design', email: 'des3@gearon.com.bd', phone: '+880 1766-000003', bloodGroup: 'B+', approved: true, password: 'de5566' },
        
        // Social Media Manager (1)
        { id: 'u27', name: 'Social Media Manager', role: 'SMM', department: 'Social Media', email: 'smm@gearon.com.bd', phone: '+880 1777-000001', bloodGroup: 'AB+', approved: true, password: 'sm9988' },
        
        // Office Staff (1)
        { id: 'u28', name: 'Office Staff', role: 'Assistant', department: 'Office Staff', email: 'staff@gearon.com.bd', phone: '+880 1788-000001', bloodGroup: 'O+', approved: true, password: 'st1144' },
        
        // HR (System Admin) - Fixed random password for HR
        { id: 'admin', name: 'System HR', role: 'HR Manager', department: 'HR', email: 'hr@gearon.com.bd', phone: '+880 1799-000001', bloodGroup: 'A+', approved: true, password: 'hr789admin' }
    ];

    const existing = localStorage.getItem('portal_users');
    if (!existing) {
        localStorage.setItem('portal_users', JSON.stringify(users));
    } else {
        // Ensure admin user is always up to date even if old storage exists
        const currentUsers = JSON.parse(existing);
        if (!currentUsers.find(u => u.id === 'admin' && u.department === 'HR')) {
            // Re-initialize to fix critical role issues
            localStorage.setItem('portal_users', JSON.stringify(users));
        }
    }
};

// Global Storage Initialization
const initStorage = () => {
    const keys = ['portal_users', 'portal_pending_users', 'portal_applications', 'portal_attendance', 'portal_tasks', 'portal_kpis', 'portal_notices', 'portal_chat'];
    keys.forEach(key => {
        if (!localStorage.getItem(key)) {
            localStorage.setItem(key, JSON.stringify([]));
        }
    });

    // Add Mock KPIs if empty
    if (JSON.parse(localStorage.getItem('portal_kpis')).length === 0) {
        const mockKpis = [
            { id: 'kpi_1', userId: 'u1', userName: 'Abu Noman', department: 'Leadership', month: '2026-04', metric: 'Strategic Initiatives', target: 10, achieved: 8, score: 85 },
            { id: 'kpi_2', userId: 'u29', userName: 'Sakib HR', department: 'HR', month: '2026-04', metric: 'Recruitment Targets', target: 5, achieved: 4, score: 90 }
        ];
        localStorage.setItem('portal_kpis', JSON.stringify(mockKpis));
    }

    initializeUsers();
};

initStorage();

const PortalFeatures = {
    getCurrentUser: () => JSON.parse(sessionStorage.getItem('currentUser')),
    getUsers: () => JSON.parse(localStorage.getItem('portal_users') || '[]'),
    
    login: (userId, password) => {
        const users = PortalFeatures.getUsers();
        const user = users.find(u => u.id === userId && u.password === password);
        if(user) {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true };
        }
        
        // Check if user is pending
        const pending = PortalFeatures.getPendingUsers();
        if (pending.find(p => p.id === userId)) {
            return { success: false, message: 'Your registration is pending HR approval.' };
        }
        
        return { success: false, message: 'Invalid ID or Password.' };
    },
    
    register: (userData) => {
        const pending = PortalFeatures.getPendingUsers();
        const users = PortalFeatures.getUsers();
        
        if (users.find(u => u.id === userData.id) || pending.find(p => p.id === userData.id)) {
            return { success: false, message: 'User ID already exists.' };
        }
        
        pending.push(userData);
        localStorage.setItem('portal_pending_users', JSON.stringify(pending));
        return { success: true };
    },
    
    getPendingUsers: () => JSON.parse(localStorage.getItem('portal_pending_users') || '[]'),
    
    approveUser: (userId) => {
        const pending = PortalFeatures.getPendingUsers();
        const users = PortalFeatures.getUsers();
        
        const userIndex = pending.findIndex(p => p.id === userId);
        if (userIndex !== -1) {
            const user = pending.splice(userIndex, 1)[0];
            users.push(user);
            localStorage.setItem('portal_pending_users', JSON.stringify(pending));
            localStorage.setItem('portal_users', JSON.stringify(users));
            return true;
        }
        return false;
    },
    
    rejectUser: (userId) => {
        const pending = PortalFeatures.getPendingUsers();
        const userIndex = pending.findIndex(p => p.id === userId);
        if (userIndex !== -1) {
            pending.splice(userIndex, 1);
            localStorage.setItem('portal_pending_users', JSON.stringify(pending));
            return true;
        }
        return false;
    },
    
    logout: function() {
        console.log('Logging out...');
        sessionStorage.clear();
        localStorage.removeItem('portal_session'); // Just in case
        window.location.href = 'login.html';
    },

    checkAuth: function() {
        if(!sessionStorage.getItem('currentUser')) {
            window.location.href = 'login.html';
        }
    },
    getUsers: () => JSON.parse(localStorage.getItem('portal_users') || '[]'),
    
    // Attendance
    getAttendance: () => JSON.parse(localStorage.getItem('portal_attendance') || '[]'),
    saveAttendance: (data) => localStorage.setItem('portal_attendance', JSON.stringify(data)),
    
    checkIn: () => {
        const user = PortalFeatures.getCurrentUser();
        const records = PortalFeatures.getAttendance();
        const today = new Date().toLocaleDateString();
        
        const existing = records.find(r => r.userId === user.id && r.date === today);
        if (existing && !existing.checkOut) {
            return { success: false, message: 'Already checked in' };
        }
        
        records.unshift({
            id: 'att_' + Date.now(),
            userId: user.id,
            userName: user.name,
            department: user.department,
            date: today,
            checkIn: new Date().toLocaleTimeString(),
            checkOut: null
        });
        
        PortalFeatures.saveAttendance(records);
        return { success: true, message: 'Checked in successfully' };
    },
    
    checkOut: () => {
        const user = PortalFeatures.getCurrentUser();
        const records = PortalFeatures.getAttendance();
        const today = new Date().toLocaleDateString();
        
        const record = records.find(r => r.userId === user.id && r.date === today && !r.checkOut);
        if (!record) {
            return { success: false, message: 'No active check-in found' };
        }
        
        record.checkOut = new Date().toLocaleTimeString();
        PortalFeatures.saveAttendance(records);
        return { success: true, message: 'Checked out successfully' };
    },
    
    isUserCheckedIn: function(userId) {
        const records = this.getAttendance();
        const today = new Date().toLocaleDateString();
        return records.some(r => r.userId === userId && r.date === today && !r.checkOut);
    },
    
    // Tasks
    getTasks: () => JSON.parse(localStorage.getItem('portal_tasks') || '[]'),
    saveTasks: (data) => localStorage.setItem('portal_tasks', JSON.stringify(data)),
    
    createTask: (title, description, assignToId, dueDate, priority = 'Low') => {
        const user = PortalFeatures.getCurrentUser();
        const users = PortalFeatures.getUsers();
        const assignee = users.find(u => u.id === assignToId);
        
        const tasks = PortalFeatures.getTasks();
        tasks.unshift({
            id: 'task_' + Date.now(),
            title,
            description,
            assignedBy: user.name,
            assignedTo: assignee ? assignee.name : 'Unknown',
            assignedToId: assignToId,
            dueDate,
            priority,
            status: 'todo', // todo, inprogress, review, done
            createdAt: new Date().toISOString()
        });
        
        PortalFeatures.saveTasks(tasks);
        return { success: true };
    },
    
    updateTaskStatus: (taskId, newStatus) => {
        const tasks = PortalFeatures.getTasks();
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            const oldStatus = task.status;
            task.status = newStatus;
            PortalFeatures.saveTasks(tasks);

            // Auto KPI if status changed to 'done'
            if (newStatus === 'done' && oldStatus !== 'done') {
                const now = new Date();
                const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
                PortalFeatures.addKPI(
                    task.assignedToId, 
                    monthStr, 
                    `Completed Task: ${task.title}`, 
                    1
                );
                // Automatically set achieved to 1 and score to 100 for completed tasks
                const kpis = PortalFeatures.getKPIs();
                if (kpis.length > 0) {
                    kpis[0].achieved = 1;
                    kpis[0].score = 100;
                    PortalFeatures.saveKPIs(kpis);
                }
            }
        }
    },
    
    // KPIs
    getKPIs: () => JSON.parse(localStorage.getItem('portal_kpis') || '[]'),
    saveKPIs: (data) => localStorage.setItem('portal_kpis', JSON.stringify(data)),
    
    addKPI: (userId, month, metric, target) => {
        const users = PortalFeatures.getUsers();
        const user = users.find(u => u.id === userId);
        const kpis = PortalFeatures.getKPIs();
        
        kpis.unshift({
            id: 'kpi_' + Date.now(),
            userId,
            userName: user ? user.name : 'Unknown',
            department: user ? user.department : 'Unknown',
            month,
            metric,
            target,
            achieved: 0,
            score: 0
        });
        
        PortalFeatures.saveKPIs(kpis);
        return { success: true };
    },
    
    updateKPI: (kpiId, achieved, score) => {
        const kpis = PortalFeatures.getKPIs();
        const kpi = kpis.find(k => k.id === kpiId);
        if (kpi) {
            kpi.achieved = achieved;
            kpi.score = score;
            PortalFeatures.saveKPIs(kpis);
        }
    },
    
    // Notices
    getNotices: () => JSON.parse(localStorage.getItem('portal_notices') || '[]'),
    saveNotices: (data) => localStorage.setItem('portal_notices', JSON.stringify(data)),
    
    addNotice: (title, content) => {
        const user = PortalFeatures.getCurrentUser();
        if(user.department !== 'HR') return { success: false, message: 'Unauthorized' };
        
        const notices = PortalFeatures.getNotices();
        notices.unshift({
            id: 'notice_' + Date.now(),
            title: title,
            content: content,
            authorName: user.name,
            createdAt: new Date().toISOString()
        });
        PortalFeatures.saveNotices(notices);
        return { success: true };
    },
    
    // Chat
    getChatMessages: () => JSON.parse(localStorage.getItem('portal_chat') || '[]'),
    saveChatMessages: (data) => localStorage.setItem('portal_chat', JSON.stringify(data)),
    
    sendChatMessage: (text) => {
        const user = PortalFeatures.getCurrentUser();
        if(!user) return false;
        
        const messages = PortalFeatures.getChatMessages();
        messages.push({
            id: 'msg_' + Date.now(),
            userId: user.id,
            userName: user.name,
            text: text,
            timestamp: new Date().toISOString()
        });
        PortalFeatures.saveChatMessages(messages);
        return true;
    },

    // --- Application Methods ---
    submitApplication: function(appData) {
        const apps = JSON.parse(localStorage.getItem('portal_applications') || '[]');
        const user = this.getCurrentUser();
        if (!user) return { success: false, message: 'Not logged in' };
        
        const newApp = {
            id: 'app_' + Date.now(),
            userId: user.id,
            userName: user.name,
            type: appData.type,
            reason: appData.reason,
            date: new Date().toLocaleDateString(),
            status: 'Pending'
        };
        
        apps.push(newApp);
        localStorage.setItem('portal_applications', JSON.stringify(apps));
        return { success: true, message: 'Application submitted successfully' };
    },

    getUserApplications: function() {
        const apps = JSON.parse(localStorage.getItem('portal_applications') || '[]');
        const user = this.getCurrentUser();
        if (!user) return [];
        return apps.filter(app => app.userId === user.id);
    },

    getAllApplications: function() {
        return JSON.parse(localStorage.getItem('portal_applications') || '[]');
    },

    updateApplicationStatus: function(appId, status) {
        const apps = JSON.parse(localStorage.getItem('portal_applications') || '[]');
        const index = apps.findIndex(app => app.id === appId);
        if (index !== -1) {
            apps[index].status = status;
            localStorage.setItem('portal_applications', JSON.stringify(apps));
            return true;
        }
        return false;
    }
};

window.PortalFeatures = PortalFeatures;
