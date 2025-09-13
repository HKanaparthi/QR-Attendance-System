const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function createUsers() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to database...');

        // Create faculty user
        try {
            const facultyUser = new User({
                username: 'faculty',
                password: 'password123',
                role: 'teacher'
            });
            await facultyUser.save();
            console.log('✅ Faculty user created successfully!');
            console.log('Username: faculty | Password: password123 | Role: teacher');
        } catch (error) {
            if (error.code === 11000) {
                console.log('ℹ️ Faculty user already exists');
            } else {
                console.error('❌ Error creating faculty user:', error.message);
            }
        }

        // Create student user
        try {
            const studentUser = new User({
                username: 'student',
                password: 'student123',
                role: 'Student'
            });
            await studentUser.save();
            console.log('✅ Student user created successfully!');
            console.log('Username: student | Password: student123 | Role: Student');
        } catch (error) {
            if (error.code === 11000) {
                console.log('ℹ️ Student user already exists');
            } else {
                console.error('❌ Error creating student user:', error.message);
            }
        }

        console.log('\n🎉 User creation completed!');
        console.log('Available users:');
        console.log('1. Faculty: faculty / password123');
        console.log('2. Student: student / student123');

        // Close connection
        mongoose.connection.close();
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        mongoose.connection.close();
    }
}

createUsers();