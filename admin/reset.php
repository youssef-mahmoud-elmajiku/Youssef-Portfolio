<?php
/**
 * Emergency One-Click Admin Password Reset & Account Fixer
 */
require_once __DIR__ . '/config.php';

$message = '';
$status = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $newPass = !empty($_POST['password']) ? trim($_POST['password']) : 'youssef_admin_2026';
    $pdo = getDbConnection();

    if (!$pdo) {
        $message = "تعذر الاتصال بقاعدة البيانات. تأكد من إعداد السيرفر وبيانات الدخول في config.php.";
        $status = "error";
    } else {
        try {
            // 1. Ensure admins table exists
            $pdo->exec("CREATE TABLE IF NOT EXISTS `admins` (
                `id` INT AUTO_INCREMENT PRIMARY KEY,
                `username` VARCHAR(50) NOT NULL UNIQUE,
                `password_hash` VARCHAR(255) NOT NULL,
                `email` VARCHAR(100) DEFAULT NULL,
                `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
                `last_login` DATETIME DEFAULT NULL
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

            // 2. Generate new fresh PHP native hash
            $hash = password_hash($newPass, PASSWORD_DEFAULT);

            // 3. Upsert admin record
            $stmt = $pdo->prepare("SELECT `id` FROM `admins` WHERE `username` = 'admin'");
            $stmt->execute();
            $admin = $stmt->fetch();

            if ($admin) {
                $up = $pdo->prepare("UPDATE `admins` SET `password_hash` = ? WHERE `id` = ?");
                $up->execute([$hash, $admin['id']]);
            } else {
                $ins = $pdo->prepare("INSERT INTO `admins` (`username`, `password_hash`, `email`) VALUES ('admin', ?, 'yuossef.mahmoud1295@gmail.com')");
                $ins->execute([$hash]);
            }

            $status = "success";
            $message = "تم تحديث وتثبيت كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول مباشرة.";
        } catch (Exception $e) {
            $status = "error";
            $message = "حدث خطأ: " . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>استعادة كلمة المرور | لوحة التحكم</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        body { background: #070913; color: #e2e8f0; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; }
        .card { background: #0f172a; border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 20px; padding: 36px 32px; max-width: 480px; width: 100%; box-shadow: 0 15px 40px rgba(0,0,0,0.6); text-align: center; }
        .icon { font-size: 44px; margin-bottom: 12px; }
        h1 { font-size: 20px; color: #22d3ee; margin-bottom: 8px; font-weight: 800; }
        p { font-size: 13px; color: #94a3b8; line-height: 1.6; margin-bottom: 20px; }
        .form-group { text-align: right; margin-bottom: 16px; }
        label { display: block; font-size: 13px; font-weight: 600; color: #cbd5e1; margin-bottom: 8px; }
        input[type="text"] { width: 100%; padding: 13px 16px; background: #070d1d; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 10px; color: #fff; font-size: 14px; outline: none; }
        input:focus { border-color: #06b6d4; box-shadow: 0 0 10px rgba(6, 182, 212, 0.2); }
        .btn { width: 100%; padding: 14px; border: none; border-radius: 10px; background: linear-gradient(135deg, #06b6d4, #3b82f6); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; text-decoration: none; display: block; margin-top: 10px; box-shadow: 0 4px 15px rgba(6, 182, 212, 0.4); }
        .btn:hover { opacity: 0.95; transform: translateY(-1px); }
        .alert { padding: 14px; border-radius: 10px; margin-bottom: 20px; font-size: 13px; font-weight: 600; line-height: 1.5; }
        .alert-success { background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); }
        .alert-error { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); }
        .footer-link { margin-top: 20px; font-size: 13px; }
        .footer-link a { color: #22d3ee; text-decoration: none; font-weight: 600; }
        .footer-link a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="card">
        <div class="icon">⚡</div>
        <h1>استعادة وتثبيت كلمة مرور لوحة التحكم</h1>
        <p>إذا ظهرت لك رسالة بيانات غير صحيحة، اضغط بالأسفل لضبط كلمة المرور الخاصة بحساب المدير (admin) فوراً وبشكل مؤكد.</p>

        <?php if (!empty($message)): ?>
            <div class="alert alert-<?= $status ?>">
                <?= htmlspecialchars($message) ?>
            </div>
            <?php if ($status === 'success'): ?>
                <a href="login.php" class="btn">الانتقال لتسجيل الدخول الآن 🚀</a>
            <?php endif; ?>
        <?php endif; ?>

        <?php if ($status !== 'success'): ?>
        <form method="POST">
            <div class="form-group">
                <label>اسم المستخدم (ثابت)</label>
                <input type="text" value="admin" disabled style="opacity: 0.7;">
            </div>
            <div class="form-group">
                <label>كلمة المرور الجديدة المراد تثبيتها</label>
                <input type="text" name="password" value="youssef_admin_2026" required>
            </div>
            <button type="submit" class="btn">تثبيت وتفعيل كلمة المرور الآن 🔒</button>
        </form>
        <?php endif; ?>

        <div class="footer-link">
            <a href="login.php">← العودة لصفحة الدخول</a>
        </div>
    </div>
</body>
</html>
