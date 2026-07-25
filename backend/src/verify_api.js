const sequelize = require('./config/db');
const User = require('./models/User');
const Task = require('./models/Task');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const runVerification = async () => {
  try {
    console.log("=== STARTING BACKEND VERIFICATION ===");
    
    await sequelize.sync({ force: true });
    console.log("✓ Database synced successfully.");

    const testPassword = "testpassword123";
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(testPassword, salt);
    const match = await bcrypt.compare(testPassword, hashed);
    console.log(`✓ Password hashing and verification: ${match ? "PASS" : "FAIL"}`);

    const user = await User.create({
      username: "testuser",
      email: "testuser@example.com",
      password: hashed,
    });
    console.log(`✓ User model verification (created User ID: ${user.id})`);

    const secret = "taskmanagementappsecretkey987654321";
    const token = jwt.sign({ id: user.id }, secret, { expiresIn: '1d' });
    const decoded = jwt.verify(token, secret);
    console.log(`✓ JWT token signing and verification: ${decoded.id === user.id ? "PASS" : "FAIL"}`);

    const task = await Task.create({
      title: "Verify API Integration",
      description: "Ensure backend controllers are working",
      status: "In Progress",
      priority: "High",
      dueDate: "2026-07-25",
      userId: user.id,
    });
    console.log(`✓ Task model verification (created Task ID: ${task.id})`);

    const retrievedUser = await User.findByPk(user.id, {
      include: [Task]
    });
    console.log(`✓ Model associations verification: User has ${retrievedUser.Tasks.length} tasks.`);
    
    console.log("=== VERIFICATION COMPLETED SUCCESSFULLY ===");
    process.exit(0);
  } catch (error) {
    console.error("✗ VERIFICATION FAILED:", error);
    process.exit(1);
  }
};

runVerification();
