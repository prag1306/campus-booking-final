const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seed() {
    console.log('🌱 Seeding database...');

    // Create campus resources
    const resources = [
        // ========== AB1 - Ground Floor ==========
        { name: 'Law Library', type: 'ROOM', capacity: 50, location: 'AB1, Ground Floor', description: 'Quiet study area and legal resources', photoUrl: 'https://picsum.photos/seed/lawlib/600/400', requiresApproval: false },
        { name: 'AB1 Classroom 101', type: 'ROOM', capacity: 60, location: 'AB1, Ground Floor', description: 'Standard classroom with projector', photoUrl: 'https://picsum.photos/seed/ab1c101/600/400', requiresApproval: false },
        { name: 'AB1 Classroom 102', type: 'ROOM', capacity: 60, location: 'AB1, Ground Floor', description: 'Standard classroom with projector', photoUrl: 'https://picsum.photos/seed/ab1c102/600/400', requiresApproval: false },
        { name: 'AB1 Classroom 103', type: 'ROOM', capacity: 55, location: 'AB1, Ground Floor', description: 'Standard classroom with whiteboard', photoUrl: 'https://picsum.photos/seed/ab1c103/600/400', requiresApproval: false },
        { name: 'AB1 Classroom 104', type: 'ROOM', capacity: 55, location: 'AB1, Ground Floor', description: 'Standard classroom with whiteboard', photoUrl: 'https://picsum.photos/seed/ab1c104/600/400', requiresApproval: false },

        // ========== AB1 - First Floor ==========
        { name: 'AB1 Classroom 201', type: 'ROOM', capacity: 60, location: 'AB1, 1st Floor', description: 'Standard classroom with projector', photoUrl: 'https://picsum.photos/seed/ab1c201/600/400', requiresApproval: false },
        { name: 'Computer Lab', type: 'LAB', capacity: 40, location: 'AB1, 1st Floor', description: 'General purpose computer lab with desktops', photoUrl: 'https://picsum.photos/seed/complab/600/400', requiresApproval: true },
        { name: 'AI Lab', type: 'LAB', capacity: 30, location: 'AB1, 1st Floor', description: 'High-performance computing lab for AI research', photoUrl: 'https://picsum.photos/seed/ailab/600/400', requiresApproval: true },
        { name: 'Moot Court', type: 'ROOM', capacity: 40, location: 'AB1, 1st Floor', description: 'Mock courtroom for law students', photoUrl: 'https://picsum.photos/seed/moot/600/400', requiresApproval: true },

        // ========== AB2 - Ground Floor ==========
        { name: 'AB2 Classroom 101', type: 'ROOM', capacity: 60, location: 'AB2, Ground Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c101/600/400', requiresApproval: false },

        // ========== AB2 - First/Upper Floor ==========
        { name: 'Biotech Lab', type: 'LAB', capacity: 35, location: 'AB2, 1st Floor', description: 'Biotechnology laboratory with research equipment', photoUrl: 'https://picsum.photos/seed/biolab/600/400', requiresApproval: true },
        { name: 'AB2 Classroom 201', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c201/600/400', requiresApproval: false },
        { name: 'AB2 Classroom 202', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c202/600/400', requiresApproval: false },
        { name: 'AB2 Classroom 203', type: 'ROOM', capacity: 45, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c203/600/400', requiresApproval: false },
        { name: 'AB2 Classroom 204', type: 'ROOM', capacity: 45, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c204/600/400', requiresApproval: false },
        { name: 'AB2 Classroom 205', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c205/600/400', requiresApproval: false },
        { name: 'AB2 Classroom 206', type: 'ROOM', capacity: 50, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c206/600/400', requiresApproval: false },
        { name: 'AB2 Classroom 207', type: 'ROOM', capacity: 45, location: 'AB2, 1st Floor', description: 'Standard classroom', photoUrl: 'https://picsum.photos/seed/ab2c207/600/400', requiresApproval: false },
        { name: 'Allied Health Resources (208)', type: 'ROOM', capacity: 40, location: 'AB2, 1st Floor', description: 'Allied health sciences classroom', photoUrl: 'https://picsum.photos/seed/ah208/600/400', requiresApproval: false },
        { name: 'Auditorium', type: 'ROOM', capacity: 300, location: 'AB2', description: 'Main auditorium with stage, sound system, and lighting', photoUrl: 'https://picsum.photos/seed/audi/600/400', requiresApproval: true },

        // ========== Sports / Grounds ==========
        { name: 'Basketball Court', type: 'COURT', capacity: 20, location: 'Sports Complex', description: 'Outdoor basketball court', photoUrl: 'https://picsum.photos/seed/basket/600/400', requiresApproval: true },
        { name: 'Cricket/Football Ground', type: 'COURT', capacity: 30, location: 'Sports Complex', description: 'Shared ground — when cricket is played, football cannot be played and vice versa', photoUrl: 'https://picsum.photos/seed/cricfoot/600/400', requiresApproval: true },
        { name: 'Pickleball Court', type: 'COURT', capacity: 4, location: 'Sports Complex', description: 'Outdoor pickleball court', photoUrl: 'https://picsum.photos/seed/pickle/600/400', requiresApproval: true },
        { name: 'Badminton Court', type: 'COURT', capacity: 4, location: 'Sports Complex', description: 'Outdoor badminton court', photoUrl: 'https://picsum.photos/seed/badminton/600/400', requiresApproval: true },
        { name: 'Volleyball Court', type: 'COURT', capacity: 12, location: 'Sports Complex', description: 'Outdoor volleyball court', photoUrl: 'https://picsum.photos/seed/volley/600/400', requiresApproval: true },
        { name: 'Cricket Net 1', type: 'COURT', capacity: 6, location: 'Sports Complex', description: 'Practice cricket net', photoUrl: 'https://picsum.photos/seed/cnet1/600/400', requiresApproval: true },
        { name: 'Cricket Net 2', type: 'COURT', capacity: 6, location: 'Sports Complex', description: 'Practice cricket net', photoUrl: 'https://picsum.photos/seed/cnet2/600/400', requiresApproval: true },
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
