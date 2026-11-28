CREATE TABLE hotels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    address TEXT,
    city TEXT,
    country TEXT,
    phone TEXT,
    email TEXT,
    website TEXT,
    logo TEXT,
    timezone TEXT DEFAULT 'UTC',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER NOT NULL,
    room_number TEXT NOT NULL,
    floor TEXT,
    type TEXT,
    status TEXT DEFAULT 'vacant',
    guest_name TEXT,
    checkin DATETIME,
    checkout DATETIME,
    language TEXT DEFAULT 'en',
    FOREIGN KEY(hotel_id) REFERENCES hotels(id)
);

CREATE TABLE devices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    device_id TEXT UNIQUE,
    hotel_id INTEGER,
    room_id INTEGER,
    mac TEXT,
    ip TEXT,
    model TEXT,
    manufacturer TEXT,
    android_version TEXT,
    launcher_version TEXT,
    online INTEGER DEFAULT 0,
    last_seen DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(hotel_id) REFERENCES hotels(id),
    FOREIGN KEY(room_id) REFERENCES rooms(id)
);

CREATE TABLE wifi (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER,
    ssid TEXT,
    password TEXT,
    security TEXT,
    FOREIGN KEY(hotel_id) REFERENCES hotels(id)
);

CREATE TABLE launcher_settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER,
    theme TEXT,
    wallpaper TEXT,
    logo TEXT,
    language TEXT,
    weather INTEGER DEFAULT 1,
    iptv INTEGER DEFAULT 1,
    youtube INTEGER DEFAULT 1,
    browser INTEGER DEFAULT 1,
    room_service INTEGER DEFAULT 1,
    checkout_time TEXT DEFAULT '11:00',
    FOREIGN KEY(hotel_id) REFERENCES hotels(id)
);

CREATE TABLE apps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER,
    app_name TEXT,
    package_name TEXT,
    enabled INTEGER DEFAULT 1,
    FOREIGN KEY(hotel_id) REFERENCES hotels(id)
);

CREATE TABLE messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER,
    room_id INTEGER,
    title TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER,
    name TEXT,
    type TEXT,
    url TEXT
);
