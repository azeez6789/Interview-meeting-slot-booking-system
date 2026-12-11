CREATE TABLE IF NOT EXISTS schedule_locks (
    id INTEGER PRIMARY KEY,
    description VARCHAR(255) NOT NULL
);

INSERT INTO schedule_locks (id, description)
VALUES (1, 'Global booking lock')
ON CONFLICT (id) DO NOTHING;
