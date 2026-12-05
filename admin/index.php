<?php
/**
 * Youssef Mahmoud Portfolio - Executive Admin Dashboard
 * Comprehensive CMS for Projects & Real-time Visitor Intelligence
 */
require_once __DIR__ . '/config.php';
checkAdminAuth();

$pdo = getDbConnection();
$message = '';
$msgType = 'success';

// Handle Project Actions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    // 1. Add / Edit Project
    if ($action === 'save_project') {
        $id = !empty($_POST['id']) ? intval($_POST['id']) : null;
        $projectId = trim($_POST['project_id']);
        $title = trim($_POST['title']);
        $category = trim($_POST['category']);
        $categoryTitle = trim($_POST['category_title']);
        $experiencePct = trim($_POST['experience_pct']);
        $techTags = trim($_POST['tech_tags']);
        $description = trim($_POST['description']);
        $descriptionAr = trim($_POST['description_ar']);
        $highlights = trim($_POST['highlights']);
        $imageUrl = trim($_POST['image_url']);
        $sortOrder = intval($_POST['sort_order'] ?? 0);
        $isActive = isset($_POST['is_active']) ? 1 : 0;

        if (empty($projectId) || empty($title)) {
            $message = 'يرجى ملء الحقول الإلزامية (معرف المشروع والعنوان).';
            $msgType = 'error';
        } else {
            try {
                if ($id) {
                    // Update
                    $stmt = $pdo->prepare("UPDATE `projects` SET 
                        `project_id` = ?, `title` = ?, `category` = ?, `category_title` = ?, 
                        `experience_pct` = ?, `tech_tags` = ?, `description` = ?, `description_ar` = ?, 
                        `highlights` = ?, `image_url` = ?, `sort_order` = ?, `is_active` = ? 
                        WHERE `id` = ?");
                    $stmt->execute([$projectId, $title, $category, $categoryTitle, $experiencePct, $techTags, $description, $descriptionAr, $highlights, $imageUrl, $sortOrder, $isActive, $id]);
                    $message = "تم تحديث المشروع بنجاح! 🚀";
                } else {
                    // Insert
                    $stmt = $pdo->prepare("INSERT INTO `projects` 
                        (`project_id`, `title`, `category`, `category_title`, `experience_pct`, `tech_tags`, `description`, `description_ar`, `highlights`, `image_url`, `sort_order`, `is_active`) 
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                    $stmt->execute([$projectId, $title, $category, $categoryTitle, $experiencePct, $techTags, $description, $descriptionAr, $highlights, $imageUrl, $sortOrder, $isActive]);
                    $message = "تمت إضافة المشروع الجديد بنجاح! 🎉";
                }
            } catch (Exception $e) {
                $message = "خطأ أثناء الحفظ: " . $e->getMessage();
                $msgType = 'error';
            }
        }
    }

    // 2. Delete Project
    elseif ($action === 'delete_project') {
        $id = intval($_POST['id']);
        try {
            $stmt = $pdo->prepare("DELETE FROM `projects` WHERE `id` = ?");
            $stmt->execute([$id]);
            $message = "تم حذف المشروع بنجاح.";
        } catch (Exception $e) {
            $message = "خطأ أثناء الحذف: " . $e->getMessage();
            $msgType = 'error';
        }
    }

    // 3. Toggle Status (Active / Hidden)
    elseif ($action === 'toggle_status') {
        $id = intval($_POST['id']);
        $current = intval($_POST['current_status']);
        $newStatus = $current === 1 ? 0 : 1;
        try {
            $stmt = $pdo->prepare("UPDATE `projects` SET `is_active` = ? WHERE `id` = ?");
            $stmt->execute([$newStatus, $id]);
            $message = "تم تغيير حالة ظهور المشروع.";
        } catch (Exception $e) {
            $message = "خطأ: " . $e->getMessage();
            $msgType = 'error';
        }
    }

    // 4. Change Password
    elseif ($action === 'change_password') {
        $newPass = $_POST['new_password'] ?? '';
        if (strlen($newPass) < 6) {
            $message = 'كلمة المرور يجب أن تكون 6 أحرف أو أكثر.';
            $msgType = 'error';
        } else {
            $hash = password_hash($newPass, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("UPDATE `admins` SET `password_hash` = ? WHERE `id` = ?");
            $stmt->execute([$hash, $_SESSION['admin_id']]);
            $message = "تم تغيير كلمة المرور بنجاح! 🔒";
        }
    }
}

// Fetch Analytics & Stats
$totalVisits = 0;
$uniqueVisitors = 0;
$mobileVisits = 0;
$desktopVisits = 0;
$corporateVisits = 0;
$recentVisitors = [];
$projects = [];

if ($pdo) {
    // Visitor Stats
    $totalVisits = $pdo->query("SELECT COUNT(*) FROM `visitors`")->fetchColumn() ?: 0;
    $uniqueVisitors = $pdo->query("SELECT COUNT(DISTINCT `ip_address`) FROM `visitors`")->fetchColumn() ?: 0;
    $mobileVisits = $pdo->query("SELECT COUNT(*) FROM `visitors` WHERE `device_type` = 'Mobile'")->fetchColumn() ?: 0;
    $desktopVisits = $pdo->query("SELECT COUNT(*) FROM `visitors` WHERE `device_type` = 'Desktop'")->fetchColumn() ?: 0;
    $corporateVisits = $pdo->query("SELECT COUNT(*) FROM `visitors` WHERE `is_corporate` = 1")->fetchColumn() ?: 0;

    // Recent Visitors (Limit 50)
    $stmt = $pdo->query("SELECT * FROM `visitors` ORDER BY `id` DESC LIMIT 50");
    $recentVisitors = $stmt->fetchAll();

    // All Projects
    $stmt = $pdo->query("SELECT * FROM `projects` ORDER BY `sort_order` ASC, `id` ASC");
    $projects = $stmt->fetchAll();
}
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>لوحة التحكم المعمارية | Youssef Mahmoud Portfolio CMS</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg-dark: #070913;
            --bg-card: #0f172a;
            --bg-card-hover: #1e293b;
            --primary: #06b6d4;
            --primary-glow: rgba(6, 182, 212, 0.4);
            --accent: #8b5cf6;
            --success: #10b981;
            --warning: #f59e0b;
            --danger: #ef4444;
            --text-main: #f8fafc;
            --text-muted: #94a3b8;
            --border: rgba(255, 255, 255, 0.08);
            --border-active: rgba(6, 182, 212, 0.4);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
        body { background: var(--bg-dark); color: var(--text-main); line-height: 1.6; min-height: 100vh; padding-bottom: 50px; }

        /* Top Navbar */
        .navbar { background: #0c1222; border-bottom: 1px solid var(--border); padding: 14px 28px; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; backdrop-filter: blur(10px); }
        .nav-brand { display: flex; align-items: center; gap: 12px; }
        .nav-logo { width: 38px; height: 38px; border-radius: 10px; background: linear-gradient(135deg, var(--primary), var(--accent)); display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 0 15px var(--primary-glow); }
        .nav-title { font-size: 18px; font-weight: 800; color: #fff; }
        .nav-sub { font-size: 11px; color: var(--text-muted); }
        .nav-actions { display: flex; align-items: center; gap: 14px; }
        .btn-view-site { color: var(--primary); text-decoration: none; font-size: 13px; font-weight: 600; padding: 7px 14px; border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 8px; transition: all 0.2s; }
        .btn-view-site:hover { background: rgba(6, 182, 212, 0.1); }
        .btn-logout { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3); padding: 7px 14px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 600; transition: all 0.2s; }
        .btn-logout:hover { background: rgba(239, 68, 68, 0.25); }

        /* Main Container */
        .container { max-width: 1320px; margin: 24px auto; padding: 0 20px; }

        /* Alerts */
        .alert { padding: 14px 18px; border-radius: 10px; margin-bottom: 22px; font-size: 14px; font-weight: 600; display: flex; align-items: center; gap: 10px; }
        .alert-success { background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); }
        .alert-error { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); }

        /* Navigation Tabs */
        .tabs { display: flex; gap: 10px; border-bottom: 1px solid var(--border); margin-bottom: 26px; padding-bottom: 10px; }
        .tab-btn { background: none; border: none; color: var(--text-muted); padding: 10px 20px; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .tab-btn:hover { color: #fff; background: rgba(255, 255, 255, 0.05); }
        .tab-btn.active { color: #fff; background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(139, 92, 246, 0.2)); border: 1px solid var(--border-active); }

        /* Stat Cards Grid */
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 28px; }
        .stat-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 18px 20px; transition: transform 0.2s; }
        .stat-card:hover { transform: translateY(-3px); border-color: var(--border-active); }
        .stat-icon { font-size: 24px; margin-bottom: 8px; }
        .stat-label { font-size: 12px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; }
        .stat-value { font-size: 26px; font-weight: 800; color: #fff; margin-top: 4px; }
        .stat-cyan { color: var(--primary); }
        .stat-purple { color: var(--accent); }
        .stat-green { color: var(--success); }
        .stat-yellow { color: var(--warning); }

        /* Table Card */
        .table-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; margin-bottom: 30px; }
        .table-header { padding: 18px 22px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
        .table-title { font-size: 16px; font-weight: 800; display: flex; align-items: center; gap: 10px; }
        .btn-add { background: linear-gradient(135deg, var(--primary), var(--accent)); color: #fff; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .btn-add:hover { opacity: 0.9; transform: translateY(-1px); }

        .data-table-wrapper { width: 100%; overflow-x: auto; }
        .data-table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: right; }
        .data-table th { background: rgba(0, 0, 0, 0.2); color: var(--text-muted); font-weight: 700; padding: 12px 16px; border-bottom: 1px solid var(--border); white-space: nowrap; }
        .data-table td { padding: 14px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.04); vertical-align: middle; }
        .data-table tr:hover td { background: rgba(255, 255, 255, 0.02); }

        /* Badges */
        .badge { display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; }
        .badge-active { background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3); }
        .badge-hidden { background: rgba(148, 163, 184, 0.15); color: #94a3b8; border: 1px solid rgba(148, 163, 184, 0.3); }
        .badge-mobile { background: rgba(139, 92, 246, 0.15); color: #c084fc; border: 1px solid rgba(139, 92, 246, 0.3); }
        .badge-desktop { background: rgba(6, 182, 212, 0.15); color: #22d3ee; border: 1px solid rgba(6, 182, 212, 0.3); }
        .badge-corp { background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3); }

        /* Project Thumb */
        .proj-thumb { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; background: #000; border: 1px solid var(--border); }
        .tech-pill { display: inline-block; background: rgba(255, 255, 255, 0.06); padding: 2px 7px; border-radius: 4px; font-size: 11px; margin: 2px; }

        /* Action Buttons */
        .action-btns { display: flex; gap: 6px; }
        .btn-action { background: rgba(255, 255, 255, 0.06); border: 1px solid var(--border); color: #fff; width: 32px; height: 32px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; font-size: 12px; }
        .btn-action:hover { background: rgba(255, 255, 255, 0.15); }
        .btn-action.edit:hover { background: rgba(6, 182, 212, 0.2); color: var(--primary); }
        .btn-action.delete:hover { background: rgba(239, 68, 68, 0.2); color: var(--danger); }

        /* Modal */
        .modal-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; z-index: 1000; padding: 20px; }
        .modal-overlay.active { display: flex; }
        .modal-box { background: var(--bg-card); border: 1px solid var(--border-active); border-radius: 18px; max-width: 780px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 28px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8); }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 14px; }
        .modal-close { background: none; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer; }
        .modal-close:hover { color: #fff; }

        /* Form Grid */
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-full { grid-column: 1 / -1; }
        .form-group { margin-bottom: 14px; text-align: right; }
        label { display: block; font-size: 12px; font-weight: 700; color: #cbd5e1; margin-bottom: 6px; }
        input[type="text"], input[type="number"], select, textarea { width: 100%; padding: 11px 14px; background: #070d1d; border: 1px solid var(--border); border-radius: 8px; color: #fff; font-size: 13px; outline: none; }
        input:focus, select:focus, textarea:focus { border-color: var(--primary); box-shadow: 0 0 10px rgba(6, 182, 212, 0.2); }
        .checkbox-group { display: flex; align-items: center; gap: 8px; margin-top: 10px; cursor: pointer; }
        .btn-save { width: 100%; padding: 13px; border: none; border-radius: 8px; background: linear-gradient(135deg, var(--primary), var(--accent)); color: #fff; font-size: 14px; font-weight: 700; cursor: pointer; margin-top: 14px; }
    </style>
</head>
<body>

    <!-- Top Navigation -->
    <header class="navbar">
        <div class="nav-brand">
            <div class="nav-logo">⚡</div>
            <div>
                <div class="nav-title">Youssef Mahmoud Portfolio CMS</div>
                <div class="nav-sub">إدارة المشاريع المعمارية وسجل الزوار الفوري • InfinityFree MySQL</div>
            </div>
        </div>
        <div class="nav-actions">
            <a href="../index.html" target="_blank" class="btn-view-site"><i class="fa fa-external-link-alt"></i> فتح البورتفوليو</a>
            <a href="logout.php" class="btn-logout"><i class="fa fa-sign-out-alt"></i> تسجيل خروج</a>
        </div>
    </header>

    <div class="container">

        <?php if (!empty($message)): ?>
            <div class="alert alert-<?= $msgType ?>">
                <i class="fa fa-<?= $msgType === 'success' ? 'check-circle' : 'exclamation-circle' ?>"></i>
                <?= htmlspecialchars($message) ?>
            </div>
        <?php endif; ?>

        <!-- Tabs -->
        <div class="tabs">
            <button class="tab-btn active" onclick="switchTab('analytics')"><i class="fa fa-chart-line"></i> إحصائيات وسجل الزوار (<?= $totalVisits ?>)</button>
            <button class="tab-btn" onclick="switchTab('projects')"><i class="fa fa-folder-open"></i> إدارة المشاريع (<?= count($projects) ?>)</button>
            <button class="tab-btn" onclick="switchTab('settings')"><i class="fa fa-cog"></i> إعدادات الحساب</button>
        </div>

        <!-- TAB 1: VISITOR INTELLIGENCE & ANALYTICS -->
        <div id="tab-analytics" class="tab-content">
            <!-- Stat Cards -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon stat-cyan"><i class="fa fa-eye"></i></div>
                    <div class="stat-label">إجمالي الزيارات</div>
                    <div class="stat-value stat-cyan"><?= number_format($totalVisits) ?></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon stat-purple"><i class="fa fa-users"></i></div>
                    <div class="stat-label">الزوار الفريدين (Unique IPs)</div>
                    <div class="stat-value stat-purple"><?= number_format($uniqueVisitors) ?></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon stat-green"><i class="fa fa-mobile-alt"></i></div>
                    <div class="stat-label">زيارات الموبايل</div>
                    <div class="stat-value stat-green"><?= number_format($mobileVisits) ?> <span style="font-size: 13px; font-weight: normal; color: #94a3b8;">(<?= $totalVisits > 0 ? round(($mobileVisits/$totalVisits)*100) : 0 ?>%)</span></div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon stat-yellow"><i class="fa fa-building"></i></div>
                    <div class="stat-label">شركات ومؤسسات (Corporate)</div>
                    <div class="stat-value stat-yellow"><?= number_format($corporateVisits) ?></div>
                </div>
            </div>

            <!-- Visitors Live Feed Table -->
            <div class="table-card">
                <div class="table-header">
                    <div class="table-title">
                        <i class="fa fa-satellite-dish" style="color: var(--primary);"></i>
                        سجل الزوار اللحظي (آخر 50 زيارة)
                    </div>
                    <span style="font-size: 12px; color: var(--text-muted);">تحديث تلقائي مع كل زيارة للبورتفوليو</span>
                </div>
                <div class="data-table-wrapper">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>الوقت والتاريخ</th>
                                <th>عنوان IP</th>
                                <th>نوع الجهاز والموديل</th>
                                <th>نظام التشغيل والمتصفح</th>
                                <th>الموقع (البلد / المدينة)</th>
                                <th>مزود الخدمة / الشركة (ISP & Org)</th>
                                <th>الصفحة ومصدر الزيارة</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (empty($recentVisitors)): ?>
                                <tr>
                                    <td colspan="7" style="text-align: center; padding: 30px; color: var(--text-muted);">
                                        لا توجد زيارات مسجلة حتى الآن. ادخل على البورتفوليو لتسجيل أول زيارة تجريبية!
                                    </td>
                                </tr>
                            <?php else: ?>
                                <?php foreach ($recentVisitors as $v): ?>
                                    <tr>
                                        <td style="white-space: nowrap; font-size: 12px; color: #cbd5e1;">
                                            <?= htmlspecialchars(date('d/m/Y - h:i A', strtotime($v['created_at']))) ?>
                                        </td>
                                        <td style="font-family: monospace; color: var(--primary);">
                                            <?= htmlspecialchars($v['ip_address']) ?>
                                        </td>
                                        <td>
                                            <?php if ($v['device_type'] === 'Mobile'): ?>
                                                <span class="badge badge-mobile"><i class="fa fa-mobile-alt"></i> <?= htmlspecialchars($v['device_model']) ?></span>
                                            <?php elseif ($v['device_type'] === 'Tablet'): ?>
                                                <span class="badge badge-purple"><i class="fa fa-tablet-alt"></i> <?= htmlspecialchars($v['device_model']) ?></span>
                                            <?php else: ?>
                                                <span class="badge badge-desktop"><i class="fa fa-laptop"></i> <?= htmlspecialchars($v['device_model']) ?></span>
                                            <?php endif; ?>
                                        </td>
                                        <td style="font-size: 12px;">
                                            <strong><?= htmlspecialchars($v['operating_system']) ?></strong><br>
                                            <span style="color: var(--text-muted); font-size: 11px;"><?= htmlspecialchars($v['browser']) ?></span>
                                        </td>
                                        <td>
                                            <i class="fa fa-map-marker-alt" style="color: #f43f5e;"></i>
                                            <?= htmlspecialchars($v['country']) ?> - <?= htmlspecialchars($v['city']) ?>
                                        </td>
                                        <td>
                                            <?php if (!empty($v['is_corporate'])): ?>
                                                <span class="badge badge-corp"><i class="fa fa-building"></i> <?= htmlspecialchars($v['isp_org']) ?></span>
                                            <?php else: ?>
                                                <span style="color: #cbd5e1;"><?= htmlspecialchars($v['isp_org']) ?></span>
                                            <?php endif; ?>
                                        </td>
                                        <td style="font-size: 11px; color: var(--text-muted); max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                            <?= htmlspecialchars($v['visited_page']) ?>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            <?php endif; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- TAB 2: PROJECTS MANAGER -->
        <div id="tab-projects" class="tab-content" style="display: none;">
            <div class="table-card">
                <div class="table-header">
                    <div class="table-title">
                        <i class="fa fa-layer-group" style="color: var(--primary);"></i>
                        قائمة مشاريع البورتفوليو (<?= count($projects) ?> مشروع)
                    </div>
                    <button class="btn-add" onclick="openProjectModal()"><i class="fa fa-plus"></i> إضافة مشروع جديد</button>
                </div>
                <div class="data-table-wrapper">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">الترتيب</th>
                                <th style="width: 60px;">الصورة</th>
                                <th>معرف وعنوان المشروع</th>
                                <th>التصنيف</th>
                                <th>نسبة الخبرة</th>
                                <th>التقنيات المستخدمة</th>
                                <th>الحالة</th>
                                <th style="text-align: center; width: 120px;">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($projects as $p): ?>
                                <tr>
                                    <td style="font-weight: 700; color: var(--primary); text-align: center;"><?= $p['sort_order'] ?></td>
                                    <td>
                                        <img src="../<?= htmlspecialchars(ltrim($p['image_url'], './')) ?>" class="proj-thumb" onerror="this.src='../assets/images/youssef-mahmoud.png'">
                                    </td>
                                    <td>
                                        <strong><?= htmlspecialchars($p['title']) ?></strong><br>
                                        <span style="font-size: 11px; color: var(--text-muted); font-family: monospace;">#<?= htmlspecialchars($p['project_id']) ?></span>
                                    </td>
                                    <td><span style="font-size: 12px; color: #cbd5e1;"><?= htmlspecialchars($p['category_title']) ?></span></td>
                                    <td><strong style="color: var(--accent);"><?= htmlspecialchars($p['experience_pct']) ?></strong></td>
                                    <td>
                                        <?php 
                                            $tags = explode(',', $p['tech_tags']);
                                            foreach (array_slice($tags, 0, 3) as $t) {
                                                echo '<span class="tech-pill">' . htmlspecialchars(trim($t)) . '</span>';
                                            }
                                            if (count($tags) > 3) echo '<span class="tech-pill">+' . (count($tags) - 3) . '</span>';
                                        ?>
                                    </td>
                                    <td>
                                        <form method="POST" style="display:inline;">
                                            <input type="hidden" name="action" value="toggle_status">
                                            <input type="hidden" name="id" value="<?= $p['id'] ?>">
                                            <input type="hidden" name="current_status" value="<?= $p['is_active'] ?>">
                                            <button type="submit" style="background:none; border:none; cursor:pointer;" title="اضغط لتبديل الحالة">
                                                <?php if ($p['is_active']): ?>
                                                    <span class="badge badge-active"><i class="fa fa-eye"></i> نشط</span>
                                                <?php else: ?>
                                                    <span class="badge badge-hidden"><i class="fa fa-eye-slash"></i> مخفي</span>
                                                <?php endif; ?>
                                            </button>
                                        </form>
                                    </td>
                                    <td style="text-align: center;">
                                        <div class="action-btns" style="justify-content: center;">
                                            <button type="button" class="btn-action edit" onclick='editProject(<?= json_encode($p, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP) ?>)' title="تعديل"><i class="fa fa-edit"></i></button>
                                            <form method="POST" onsubmit="return confirm('هل أنت متأكد من حذف هذا المشروع نهائياً؟');" style="display: inline;">
                                                <input type="hidden" name="action" value="delete_project">
                                                <input type="hidden" name="id" value="<?= $p['id'] ?>">
                                                <button type="submit" class="btn-action delete" title="حذف"><i class="fa fa-trash"></i></button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- TAB 3: SETTINGS -->
        <div id="tab-settings" class="tab-content" style="display: none;">
            <div class="table-card" style="max-width: 600px; margin: 0 auto;">
                <div class="table-header">
                    <div class="table-title"><i class="fa fa-shield-alt" style="color: var(--primary);"></i> تأمين الحساب وكلمة المرور</div>
                </div>
                <div style="padding: 24px;">
                    <form method="POST">
                        <input type="hidden" name="action" value="change_password">
                        <div class="form-group">
                            <label>اسم المستخدم الحالي</label>
                            <input type="text" value="<?= htmlspecialchars($_SESSION['admin_username']) ?>" disabled style="opacity: 0.7;">
                        </div>
                        <div class="form-group">
                            <label>كلمة المرور الجديدة</label>
                            <input type="password" name="new_password" placeholder="أدخل كلمة مرور قوية جديدة" required minlength="6">
                        </div>
                        <button type="submit" class="btn-save"><i class="fa fa-key"></i> حفظ كلمة المرور الجديدة</button>
                    </form>
                </div>
            </div>
        </div>

    </div>

    <!-- MODAL: ADD / EDIT PROJECT -->
    <div id="projectModal" class="modal-overlay">
        <div class="modal-box">
            <div class="modal-header">
                <h3 id="modalTitle" style="font-size: 18px; color: var(--primary);">إضافة مشروع جديد</h3>
                <button type="button" class="modal-close" onclick="closeProjectModal()">&times;</button>
            </div>
            <form method="POST">
                <input type="hidden" name="action" value="save_project">
                <input type="hidden" name="id" id="form_id" value="">

                <div class="form-grid">
                    <div class="form-group">
                        <label>معرف المشروع الإنجليزي (ID) *</label>
                        <input type="text" name="project_id" id="form_project_id" placeholder="e.g. r2k-gaming" required>
                    </div>
                    <div class="form-group">
                        <label>عنوان المشروع (Title) *</label>
                        <input type="text" name="title" id="form_title" placeholder="e.g. R2K Gaming Lounge & Cyber Cafe OS 🎮" required>
                    </div>

                    <div class="form-group">
                        <label>التصنيف الأساسي (Category Filter)</label>
                        <select name="category" id="form_category">
                            <option value="web development">Web development</option>
                            <option value="applications">Applications</option>
                            <option value="ai & machine learning">AI & Machine Learning</option>
                            <option value="enterprise & systems">Enterprise & Systems</option>
                            <option value="web development, enterprise & systems">Web Development & Enterprise</option>
                            <option value="applications, enterprise & systems">Applications & Enterprise</option>
                            <option value="ai & machine learning, applications">AI & Machine Learning / Apps</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>مسمى التصنيف الفرعي (Category Title)</label>
                        <input type="text" name="category_title" id="form_category_title" placeholder="e.g. Desktop & Enterprise / Gaming Kiosk">
                    </div>

                    <div class="form-group">
                        <label>نسبة الخبرة والعمق الفني (Experience %)</label>
                        <input type="text" name="experience_pct" id="form_experience_pct" placeholder="95%">
                    </div>
                    <div class="form-group">
                        <label>ترتيب العرض (Sort Order)</label>
                        <input type="number" name="sort_order" id="form_sort_order" value="1">
                    </div>

                    <div class="form-full form-group">
                        <label>التقنيات المستخدمة (Tech Tags - مفصولة بفاصلة)</label>
                        <input type="text" name="tech_tags" id="form_tech_tags" placeholder="React 19, TypeScript, Electron, Socket.IO, Express">
                    </div>

                    <div class="form-full form-group">
                        <label>مسار الصورة (Image URL / Path)</label>
                        <input type="text" name="image_url" id="form_image_url" placeholder="./assets/images/project-r2k-gaming.png">
                    </div>

                    <div class="form-full form-group">
                        <label>الوصف بالإنجليزية (English Description)</label>
                        <textarea name="description" id="form_description" rows="3" placeholder="Overview of architecture and key functionalities..."></textarea>
                    </div>

                    <div class="form-full form-group">
                        <label>الوصف بالعربية (Arabic Description)</label>
                        <textarea name="description_ar" id="form_description_ar" rows="3" placeholder="شرح المشروع والمعمارية باللغة العربية..."></textarea>
                    </div>

                    <div class="form-full form-group">
                        <label>أبرز النقاط والمميزات (Highlights - مفصولة بـ | )</label>
                        <input type="text" name="highlights" id="form_highlights" placeholder="Feature 1 | Feature 2 | Feature 3">
                    </div>

                    <div class="form-full">
                        <label class="checkbox-group">
                            <input type="checkbox" name="is_active" id="form_is_active" value="1" checked>
                            <span>تفعيل ظهور المشروع في البورتفوليو</span>
                        </label>
                    </div>
                </div>

                <button type="submit" class="btn-save">حفظ وتحديث المشروع 💾</button>
            </form>
        </div>
    </div>

    <script>
        function switchTab(tabId) {
            document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.getElementById('tab-' + tabId).style.display = 'block';
            event.currentTarget.classList.add('active');
        }

        const modal = document.getElementById('projectModal');

        function openProjectModal() {
            document.getElementById('modalTitle').textContent = 'إضافة مشروع جديد';
            document.getElementById('form_id').value = '';
            document.getElementById('form_project_id').value = '';
            document.getElementById('form_title').value = '';
            document.getElementById('form_category').value = 'web development';
            document.getElementById('form_category_title').value = '';
            document.getElementById('form_experience_pct').value = '95%';
            document.getElementById('form_sort_order').value = <?= count($projects) + 1 ?>;
            document.getElementById('form_tech_tags').value = '';
            document.getElementById('form_image_url').value = './assets/images/project-';
            document.getElementById('form_description').value = '';
            document.getElementById('form_description_ar').value = '';
            document.getElementById('form_highlights').value = '';
            document.getElementById('form_is_active').checked = true;
            modal.classList.add('active');
        }

        function editProject(p) {
            document.getElementById('modalTitle').textContent = 'تعديل مشروع: ' + p.title;
            document.getElementById('form_id').value = p.id;
            document.getElementById('form_project_id').value = p.project_id;
            document.getElementById('form_title').value = p.title;
            document.getElementById('form_category').value = p.category;
            document.getElementById('form_category_title').value = p.category_title;
            document.getElementById('form_experience_pct').value = p.experience_pct;
            document.getElementById('form_sort_order').value = p.sort_order;
            document.getElementById('form_tech_tags').value = p.tech_tags;
            document.getElementById('form_image_url').value = p.image_url;
            document.getElementById('form_description').value = p.description;
            document.getElementById('form_description_ar').value = p.description_ar;
            document.getElementById('form_highlights').value = p.highlights;
            document.getElementById('form_is_active').checked = parseInt(p.is_active) === 1;
            modal.classList.add('active');
        }

        function closeProjectModal() {
            modal.classList.remove('active');
        }

        window.onclick = function(e) {
            if (e.target === modal) closeProjectModal();
        };
    </script>
</body>
</html>
