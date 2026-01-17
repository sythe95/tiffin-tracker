export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // CORS Headers
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, DELETE, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (method === "OPTIONS") return new Response(null, { headers: corsHeaders });

    const jsonResponse = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });

    // --- ROUTES ---

    // 1. LOGIN
    if (path === "/api/login" && method === "POST") {
      try {
        const { name, password } = await request.json();
        const user = await env.DB.prepare("SELECT * FROM Users WHERE name = ? AND password_text = ?").bind(name, password).first();
        if (!user) return jsonResponse({ error: "Invalid credentials" }, 401);
        const { password_text, ...safeUser } = user;
        return jsonResponse({ user: safeUser });
      } catch (e) { return jsonResponse({ error: "Bad Request" }, 400); }
    }

    // 2. GET USERS (For Checkboxes)
    if (path === "/api/users" && method === "GET") {
      const users = await env.DB.prepare("SELECT id, name FROM Users WHERE role = 'member' AND is_active = 1").all();
      return jsonResponse(users.results);
    }

	// NEW: Get ALL Team Members (For Management Page)
    if (path === "/api/team" && method === "GET") {
        const users = await env.DB.prepare("SELECT id, name, password_text, is_active FROM Users WHERE role = 'member'").all();
        return jsonResponse(users.results);
    }

    // NEW: Add New Member
    if (path === "/api/team" && method === "POST") {
        try {
            const { name, password } = await request.json();
            await env.DB.prepare("INSERT INTO Users (name, password_text, is_active) VALUES (?, ?, 1)")
                .bind(name, password)
                .run();
            return jsonResponse({ success: true });
        } catch(e) {
            return jsonResponse({ error: "Name already exists" }, 400);
        }
    }

    // NEW: Toggle Active Status (Deactivate/Activate)
    if (path === "/api/team" && method === "PUT") {
        const { id, is_active } = await request.json();
        await env.DB.prepare("UPDATE Users SET is_active = ? WHERE id = ?")
            .bind(is_active, id)
            .run();
        return jsonResponse({ success: true });
    }

    // 3. SAVE ENTRY (Now with Meal Type)
    if (path === "/api/entry" && method === "POST") {
      try {
        const { date, meal_type, price, userIds } = await request.json(); // Added meal_type

        // Insert Entry
        const entryResult = await env.DB.prepare(
            "INSERT INTO DailyEntries (date, meal_type, price) VALUES (?, ?, ?) RETURNING id"
        ).bind(date, meal_type, price).first();
        
        const entryId = entryResult.id;

        // Link Users
        if (userIds && userIds.length > 0) {
            const stmts = userIds.map(uid => 
                env.DB.prepare("INSERT INTO UserTiffinLog (entry_id, user_id) VALUES (?, ?)").bind(entryId, uid)
            );
            await env.DB.batch(stmts);
        }
        return jsonResponse({ success: true });
      } catch (err) {
        return jsonResponse({ error: "Duplicate entry for this meal/date!" }, 500);
      }
    }

    // 4. GET HISTORY (New - For Member View & Admin Undo)
    // Query param: ?month=2025-01 (Optional, fetches recent if missing)
    if (path === "/api/history" && method === "GET") {
        const userId = url.searchParams.get("userId"); // Optional (if present, shows only THAT user's meals)
        const month = url.searchParams.get("month");   // Format YYYY-MM

        let query = `
            SELECT de.id, de.date, de.meal_type, de.price, 
                   GROUP_CONCAT(u.name, ', ') as names,
                   COUNT(utl.user_id) as count
            FROM DailyEntries de
            LEFT JOIN UserTiffinLog utl ON de.id = utl.entry_id
            LEFT JOIN Users u ON utl.user_id = u.id
        `;
        
        let params = [];
        let whereClauses = [];

        // Filter by Month (Default behavior for Admin)
        if (month) {
            whereClauses.push("de.date LIKE ?");
            params.push(`${month}%`);
        }

        // Filter by User (For Member View)
        if (userId) {
            // Complex filtering for Member view to keep "names" correct is tricky in one query.
            // Simplified: If fetching for member, we usually just want THEIR cost.
            // But for Admin "All Transactions" view, we stick to the main query above.
            
            // NOTE: If userId is provided, we filter the JOIN
             whereClauses.push("utl.user_id = ?");
             params.push(userId);
        }

        if (whereClauses.length > 0) {
            query += " WHERE " + whereClauses.join(" AND ");
        }

        query += " GROUP BY de.id ORDER BY de.date DESC, de.id DESC";

        const results = await env.DB.prepare(query).bind(...params).all();
        return jsonResponse(results.results);
    }

    // 5. DELETE ENTRY (Undo)
    if (path === "/api/entry" && method === "DELETE") {
        const { id } = await request.json();
        await env.DB.prepare("DELETE FROM DailyEntries WHERE id = ?").bind(id).run();
        return jsonResponse({ success: true });
    }

    return jsonResponse({ error: "Not Found" }, 404);
  },
};