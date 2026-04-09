-- 6. Seed an admin user (password: "admin123" — change in production!)
-- The password hash below is bcrypt hash of "admin123"
INSERT INTO users (name, email, password, role)
VALUES (
  'Admin User',
  'admin@example.com',
  '$2b$10$vpSTWCsGgRWodGIM6tcLw.Yx.5I7Rwri/cxeQBCrxlXjU2HLX4H7G',
  'admin'
) ON CONFLICT (email) DO NOTHING;

-- 7. Seed a regular user (password: "user123" — change in production!)
INSERT INTO users (name, email, password, role)
VALUES (
  'John Doe',
  'user@example.com',
  '$2b$10$DfSAXPGixX64hmMPD25LkuJKbMSc9krsNlqCz4WbkQMrk7JP812TW',
  'user'
) ON CONFLICT (email) DO NOTHING;
