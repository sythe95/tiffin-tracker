DROP TABLE IF EXISTS UserTiffinLog;
DROP TABLE IF EXISTS DailyEntries;
DROP TABLE IF EXISTS Users;

CREATE TABLE Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE, -- Unique names prevent duplicates
    role TEXT NOT NULL DEFAULT 'member',
    password_text TEXT NOT NULL,
    is_active BOOLEAN DEFAULT 1 -- 1 = Active, 0 = Inactive (Left the group)
);

CREATE TABLE DailyEntries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    meal_type TEXT NOT NULL,
    price REAL NOT NULL
    -- UNIQUE constraint removed so you can have multiple Dinners per day
);

CREATE TABLE UserTiffinLog (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entry_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    FOREIGN KEY (entry_id) REFERENCES DailyEntries(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE
);

-- Seed Data
INSERT INTO Users (name, role, password_text, is_active) VALUES 
('Recorder', 'admin', 'admin123', 1),
('Member1', 'member', '1234', 1),
('Member2', 'member', '1234', 1);