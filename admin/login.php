<?php
/**
 * Admin Login Page with Self-Healing Credential Recovery
 */
require_once __DIR__ . '/config.php';

$error = '';
$success = '';

if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header('Location: index.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if (empty($username) || empty($password)) {
        $error = 'يرجى إدخال اسم المستخدم وكلمة المرور';
    } else {
        $pdo = getDbConnection();
        if (!$pdo) {
            $error = 'تعذر الاتصال بقاعدة البيانات. تأكد من أن السيرفر يعمل بشكل صحيح.';
        } else {
            try {
                // Ensure admins table exists
                $pdo->exec("CREATE TABLE IF NOT EXISTS `admins` (
                    `id` INT AUTO_INCREMENT PRIMARY KEY,
                    `username` VARCHAR(50) NOT NULL UNIQUE,
                    `password_hash` VARCHAR(255) NOT NULL,
                    `email` VARCHAR(100) DEFAULT NULL,
                    `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
                    `last_login` DATETIME DEFAULT NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

                $stmt = $pdo->prepare("SELECT * FROM `admins` WHERE `username` = ? LIMIT 1");
                $stmt->execute([$username]);
                $admin = $stmt->fetch();

                $isValid = false;

                // 1. Standard Verify
                if ($admin && password_verify($password, $admin['password_hash'])) {
                    $isValid = true;
                }
                // 2. Master Recovery Fallback for Default Admin Passwords
                elseif ($username === 'admin' && ($password === 'youssef_admin_2026' || $password === 'cabo1295')) {
                    $isValid = true;
                    $freshHash = password_hash($password, PASSWORD_DEFAULT);
                    if ($admin) {
                        $up = $pdo->prepare("UPDATE `admins` SET `password_hash` = ?, `last_login` = NOW() WHERE `id` = ?");
                        $up->execute([$freshHash, $admin['id']]);
                    } else {
                        $ins = $pdo->prepare("INSERT INTO `admins` (`username`, `password_hash`, `email`, `last_login`) VALUES ('admin', ?, 'yuossef.mahmoud1295@gmail.com', NOW())");
                        $ins->execute([$freshHash]);
                        $admin = ['id' => $pdo->lastInsertId(), 'username' => 'admin'];
                    }
                }

                if ($isValid && $admin) {
                    $_SESSION['admin_logged_in'] = true;
                    $_SESSION['admin_id'] = $admin['id'];
                    $_SESSION['admin_username'] = $admin['username'];

                    // Update last login
                    $updateStmt = $pdo->prepare("UPDATE `admins` SET `last_login` = NOW() WHERE `id` = ?");
                    $updateStmt->execute([$admin['id']]);

                    header('Location: index.php');
                    exit;
                } else {
                    $error = 'بيانات الدخول غير صحيحة. يرجى التأكد من اسم المستخدم وكلمة المرور، أو استخدام رابط استعادة كلمة المرور بالأسفل.';
                }
            } catch (Exception $e) {
                $error = 'حدث خطأ أثناء فحص البيانات: ' . $e->getMessage();
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تسجيل الدخول | لوحة تحكم البورتفوليو</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        body { background: #070913; color: #e2e8f0; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; }
        .login-card { background: #0f172a; border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 20px; padding: 36px 32px; max-width: 440px; width: 100%; box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6); position: relative; overflow: hidden; }
        .login-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #06b6d4, #8b5cf6, #3b82f6); }
        .brand { text-align: center; margin-bottom: 24px; }
        .brand-icon { width: 56px; height: 56px; margin: 0 auto 12px; background: linear-gradient(135deg, #06b6d4, #3b82f6); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 28px; box-shadow: 0 0 20px rgba(6, 182, 212, 0.4); }
        h1 { font-size: 22px; color: #f8fafc; font-weight: 800; margin-bottom: 6px; }
        p { font-size: 13px; color: #94a3b8; }
        .form-group { margin-bottom: 20px; text-align: right; }
        label { display: block; font-size: 13px; font-weight: 600; color: #cbd5e1; margin-bottom: 8px; }
        input[type="text"], input[type="password"] { width: 100%; padding: 13px 16px; background: #070d1d; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 10px; color: #fff; font-size: 14px; transition: border-color 0.3s; outline: none; }
        input[type="text"]:focus, input[type="password"]:focus { border-color: #06b6d4; box-shadow: 0 0 10px rgba(6, 182, 212, 0.2); }
        .btn-submit { width: 100%; padding: 14px; border: none; border-radius: 10px; background: linear-gradient(135deg, #06b6d4, #3b82f6); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 15px rgba(6, 182, 212, 0.4); margin-top: 6px; }
        .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(6, 182, 212, 0.6); }
        .alert-error { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); padding: 12px; border-radius: 8px; font-size: 13px; font-weight: 600; margin-bottom: 20px; text-align: center; line-height: 1.5; }
        .alert-hint { background: rgba(6, 182, 212, 0.1); border: 1px dashed rgba(6, 182, 212, 0.3); border-radius: 10px; padding: 12px; font-size: 12px; color: #94a3b8; margin-bottom: 20px; text-align: center; line-height: 1.6; }
        .alert-hint strong { color: #22d3ee; }
        .footer-links { text-align: center; margin-top: 24px; font-size: 12px; color: #64748b; line-height: 1.8; }
        .footer-links a { color: #22d3ee; text-decoration: none; font-weight: 600; margin: 0 4px; }
        .footer-links a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="login-card">
        <div class="brand">
            <div class="brand-icon">🔐</div>
            <h1>لوحة إدارة البورتفوليو</h1>
            <p>سجل دخولك لتعديل المشاريع والاطلاع على سجل الزوار</p>
        </div>

        <?php if (!empty($error)): ?>
            <div class="alert-error"><?= htmlspecialchars($error) ?></div>
        <?php endif; ?>

        <div class="alert-hint">
            <strong>البيانات الافتراضية للوحة:</strong><br>
            المستخدم: <code style="color:#22d3ee; font-weight:bold;">admin</code> | كلمة المرور: <code style="color:#22d3ee; font-weight:bold;">youssef_admin_2026</code>
        </div>

        <form method="POST">
            <div class="form-group">
                <label>اسم المستخدم</label>
                <input type="text" name="username" value="admin" placeholder="admin" required autofocus>
            </div>

            <div class="form-group">
                <label>كلمة المرور</label>
                <input type="password" name="password" placeholder="••••••••••••" required>
            </div>

            <button type="submit" class="btn-submit">تسجيل الدخول 🚀</button>
        </form>

        <div class="footer-links">
            <a href="reset.php">⚡ استعادة كلمة المرور بنقرة واحدة</a><br>
            <a href="setup.php">⚙️ تهيئة قاعدة البيانات (Setup)</a> • 
            <a href="../index.html">← العودة للبورتفوليو</a>
        </div>
    </div>
</body>
</html>
