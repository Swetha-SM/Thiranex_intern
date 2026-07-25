const testHttp = async () => {
  try {
    console.log("=== STARTING HTTP API TEST ON LOCALHOST:5000 ===");
    
    const baseRes = await fetch("http://localhost:5000/");
    const baseData = await baseRes.json();
    console.log("✓ Base route response:", baseData);

    const suffix = Date.now();
    const regRes = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: `httpuser_${suffix}`,
        email: `httpuser_${suffix}@example.com`,
        password: "password123"
      })
    });
    
    if (!regRes.ok) {
      const errText = await regRes.text();
      throw new Error(`Register failed: ${regRes.status} - ${errText}`);
    }

    const regData = await regRes.json();
    console.log("✓ User register endpoint response (User ID):", regData.id);
    const token = regData.token;

    const meRes = await fetch("http://localhost:5000/api/auth/me", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const meData = await meRes.json();
    console.log("✓ Get profile (/me) response:", meData.username);

    const taskRes = await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        title: "Verify HTTP endpoints",
        description: "Integrate frontend with backend",
        priority: "High",
        status: "Pending",
        dueDate: "2026-07-26"
      })
    });
    const taskData = await taskRes.json();
    console.log("✓ Create task endpoint response (Task ID):", taskData.id);

    const getTasksRes = await fetch("http://localhost:5000/api/tasks", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const tasks = await getTasksRes.json();
    console.log(`✓ Get tasks endpoint response: retrieved ${tasks.length} tasks.`);

    console.log("=== HTTP API INTEGRATION TESTS COMPLETED SUCCESSFULLY ===");
    process.exit(0);
  } catch (error) {
    console.error("✗ HTTP API INTEGRATION TESTS FAILED:", error.message);
    process.exit(1);
  }
};

testHttp();
