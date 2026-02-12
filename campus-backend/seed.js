const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seed() {
    console.log('🌱 Seeding database...');

    // Create campus resources
    const resources = [
        // ========== AB1 - Ground Floor ==========
        { name: 'Law Library', type: 'ROOM', capacity: 50, location: 'AB1, Ground Floor', description: 'Quiet study area and legal resources', photoUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB1 Classroom 101', type: 'ROOM', capacity: 60, location: 'AB1, Ground Floor', description: 'Standard classroom with projector', photoUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB1 Classroom 102', type: 'ROOM', capacity: 60, location: 'AB1, Ground Floor', description: 'Standard classroom with projector', photoUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB1 Classroom 103', type: 'ROOM', capacity: 55, location: 'AB1, Ground Floor', description: 'Standard classroom with whiteboard', photoUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB1 Classroom 104', type: 'ROOM', capacity: 55, location: 'AB1, Ground Floor', description: 'Standard classroom with whiteboard', photoUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop', requiresApproval: false },

        // ========== AB1 - First Floor ==========
        { name: 'AB1 Classroom 201', type: 'ROOM', capacity: 60, location: 'AB1, 1st Floor', description: 'Standard classroom with projector', photoUrl: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'Computer Lab', type: 'LAB', capacity: 40, location: 'AB1, 1st Floor', description: 'General purpose computer lab with desktops', photoUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'AI Lab', type: 'LAB', capacity: 30, location: 'AB1, 1st Floor', description: 'High-performance computing lab for AI research', photoUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Moot Court', type: 'ROOM', capacity: 40, location: 'AB1, 1st Floor', description: 'Mock courtroom for law students', photoUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop', requiresApproval: true },

        // ========== AB2 - Ground Floor ==========
        { name: 'AB2 Classroom 101', type: 'ROOM', capacity: 60, location: 'AB2, Ground Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop', requiresApproval: false },

        // ========== AB2 - First/Upper Floor ==========
        { name: 'Biotech Lab', type: 'LAB', capacity: 35, location: 'AB2, 1st Floor', description: 'Biotechnology laboratory with research equipment', photoUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'AB2 Classroom 201', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB2 Classroom 202', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB2 Classroom 203', type: 'ROOM', capacity: 45, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB2 Classroom 204', type: 'ROOM', capacity: 45, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB2 Classroom 205', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB2 Classroom 206', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'AB2 Classroom 207', type: 'ROOM', capacity: 45, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'Allied Health Resources (208)', type: 'ROOM', capacity: 40, location: 'AB2, 1st Floor', description: 'Allied health sciences classroom', photoUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop', requiresApproval: false },
        { name: 'Auditorium', type: 'ROOM', capacity: 300, location: 'AB2', description: 'Main auditorium with stage, sound system, and lighting', photoUrl: 'https://images.unsplash.com/photo-1507924023242-cc06f2c1fe42?w=600&h=400&fit=crop', requiresApproval: true },

        // ========== Sports / Grounds ==========
        { name: 'Basketball Court', type: 'COURT', capacity: 20, location: 'Sports Complex', description: 'Outdoor basketball court', photoUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Cricket/Football Ground', type: 'COURT', capacity: 30, location: 'Sports Complex', description: 'Shared ground — when cricket is played, football cannot be played and vice versa', photoUrl: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Pickleball Court', type: 'COURT', capacity: 4, location: 'Sports Complex', description: 'Outdoor pickleball court', photoUrl: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Badminton Court', type: 'COURT', capacity: 4, location: 'Sports Complex', description: 'Outdoor badminton court', photoUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Volleyball Court', type: 'COURT', capacity: 12, location: 'Sports Complex', description: 'Outdoor volleyball court', photoUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Cricket Net 1', type: 'COURT', capacity: 6, location: 'Sports Complex', description: 'Practice cricket net', photoUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&h=400&fit=crop', requiresApproval: true },
        { name: 'Cricket Net 2', type: 'COURT', capacity: 6, location: 'Sports Complex', description: 'Practice cricket net', photoUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&h=400&fit=crop', requiresApproval: true },
    ];

    for (const resource of resources) {
        await prisma.resource.upsert({
            where: { id: resources.indexOf(resource) + 1 },
            update: resource,
            create: resource,
        });
    }

    console.log(`✅ Seeded ${resources.length} resources`);

    // Create users
    const bcrypt = require('bcryptjs');

    // Admin
    const adminPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.upsert({
        where: { email: 'admin@unibook.edu' },
        update: {},
        create: {
            email: 'admin@unibook.edu',
            password: adminPassword,
            name: 'Admin',
            role: 'admin',
            department: 'Administration',
        },
    });

    // Student
    const studentPassword = await bcrypt.hash('student123', 10);
    await prisma.user.upsert({
        where: { email: 'student@unibook.edu' },
        update: {},
        create: {
            email: 'student@unibook.edu',
            password: studentPassword,
            name: 'John Student',
            role: 'student',
            department: 'Computer Science',
        },
    });

    // Faculty
    const facultyPassword = await bcrypt.hash('faculty123', 10);
    await prisma.user.upsert({
        where: { email: 'faculty@unibook.edu' },
        update: {},
        create: {
            email: 'faculty@unibook.edu',
            password: facultyPassword,
            name: 'Prof. Smith',
            role: 'faculty',
            department: 'Computer Science',
        },
    });

    console.log('✅ Seeded users:');
    console.log('   admin@unibook.edu / admin123');
    console.log('   student@unibook.edu / student123');
    console.log('   faculty@unibook.edu / faculty123');

    await prisma.$disconnect();
}

seed().catch(console.error);
