<?php
/**
 * One-Click Database Setup & Initial Seeder
 * Creates tables (admins, projects, visitors) and seeds existing 26 projects
 */
require_once __DIR__ . '/config.php';

$message = '';
$status = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['run_setup'])) {
    $pdo = getDbConnection();
    if (!$pdo) {
        $message = "تعذر الاتصال بقاعدة البيانات. تأكد من رفع الملفات على سيرفر InfinityFree وتفعيل قاعدة البيانات.";
        $status = "error";
    } else {
        try {
            // 1. Create Admins Table
            $pdo->exec("CREATE TABLE IF NOT EXISTS `admins` (
                `id` INT AUTO_INCREMENT PRIMARY KEY,
                `username` VARCHAR(50) NOT NULL UNIQUE,
                `password_hash` VARCHAR(255) NOT NULL,
                `email` VARCHAR(100) DEFAULT NULL,
                `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
                `last_login` DATETIME DEFAULT NULL
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

            // 2. Create Projects Table
            $pdo->exec("CREATE TABLE IF NOT EXISTS `projects` (
                `id` INT AUTO_INCREMENT PRIMARY KEY,
                `project_id` VARCHAR(100) NOT NULL UNIQUE,
                `title` VARCHAR(255) NOT NULL,
                `category` VARCHAR(100) NOT NULL DEFAULT 'web development',
                `category_title` VARCHAR(255) NOT NULL,
                `experience_pct` VARCHAR(10) NOT NULL DEFAULT '95%',
                `tech_tags` VARCHAR(255) NOT NULL,
                `description` TEXT NOT NULL,
                `description_ar` TEXT NOT NULL,
                `highlights` TEXT NOT NULL,
                `image_url` VARCHAR(255) NOT NULL,
                `sort_order` INT NOT NULL DEFAULT 0,
                `is_active` TINYINT(1) NOT NULL DEFAULT 1,
                `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
                `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

            // 3. Create Visitors Log Table (Analytics & Lead Tracking)
            $pdo->exec("CREATE TABLE IF NOT EXISTS `visitors` (
                `id` INT AUTO_INCREMENT PRIMARY KEY,
                `ip_address` VARCHAR(45) NOT NULL,
                `device_type` VARCHAR(50) DEFAULT 'Desktop',
                `device_model` VARCHAR(100) DEFAULT 'Unknown',
                `operating_system` VARCHAR(100) DEFAULT 'Unknown',
                `browser` VARCHAR(100) DEFAULT 'Unknown',
                `screen_resolution` VARCHAR(50) DEFAULT NULL,
                `country` VARCHAR(100) DEFAULT 'Unknown',
                `city` VARCHAR(100) DEFAULT 'Unknown',
                `isp_org` VARCHAR(255) DEFAULT 'Unknown',
                `is_corporate` TINYINT(1) DEFAULT 0,
                `visited_page` VARCHAR(255) DEFAULT '/',
                `referrer` VARCHAR(255) DEFAULT NULL,
                `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

            // 4. Create or update default Admin with valid fresh hash
            $defaultPassHash = password_hash('youssef_admin_2026', PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("SELECT `id` FROM `admins` WHERE `username` = 'admin'");
            $stmt->execute();
            $admin = $stmt->fetch();
            if ($admin) {
                $upAdmin = $pdo->prepare("UPDATE `admins` SET `password_hash` = ? WHERE `id` = ?");
                $upAdmin->execute([$defaultPassHash, $admin['id']]);
            } else {
                $insAdmin = $pdo->prepare("INSERT INTO `admins` (`username`, `password_hash`, `email`) VALUES ('admin', ?, 'yuossef.mahmoud1295@gmail.com')");
                $insAdmin->execute([$defaultPassHash]);
            }

            // 5. Seed Initial 26 Projects if projects table is empty
            $stmt = $pdo->query("SELECT COUNT(*) FROM `projects`");
            $projCount = $stmt->fetchColumn();

            if ($projCount == 0) {
                $initialProjects = [
                    ['seismoscope', 'SeismoScope 🌍', 'ai & machine learning', 'AI & Machine Learning / Python GUI', '95%', 'Python 3.12, PySide6 Qt, Scikit-Learn, XGBoost, SHAP, Plotly, Pandas, Pytest', 'An end-to-end scientific machine learning system analyzing 72,583 global seismic events.', 'تطبيق علمي متكامل لتعلم الآلة وتحليل الأنماط الجيوفيزيائية للزلازل حول العالم.', '72,583 Global Seismic Events | XGBoost Magnitude Classifier | Plotly Visualizations | SHAP Explainable AI', './assets/images/project-seismoscope.png', 1],
                    ['elmajiku-vault', 'ELMAJIKU Vault 🔐', 'applications', 'Mobile Application / Flutter Security', '95%', 'Flutter 3, Dart, AES-256 GCM, Biometrics, Drift, Clean Architecture', 'Zero-knowledge biometric encrypted offline mobile vault.', 'تطبيق هاتف مشفر بتقنية المعرفة الصفرية لتخزين البيانات الحساسة.', 'Zero-Knowledge Cryptography | AES-256 GCM Cipher | Biometric Vault', './assets/images/DAlilak.Apk.png', 2],
                    ['hawalek', 'Hawalek Super-App (منصة حواليك) 🚀', 'web development', 'Web Development / Laravel Super-App', '95%', 'Laravel 11, React 19, TypeScript, Tailwind CSS, MySQL, REST API', 'Multi-tenant commercial super-app and service marketplace.', 'منصة رقمية وسوبر-آب تجاري متعدد الخدمات والتجار.', 'Multi-Vendor SaaS Architecture | 750+ Backend Controllers | Real-Time Notifications', './assets/images/project-2.png', 3],
                    ['codezone', 'CodeZone LMS & Examination Portal 🎓', 'web development, enterprise & systems', 'Web & Security / Anti-Cheat LMS Portal', '94%', 'PHP 8.2, MySQL, JavaScript, Anti-Cheat Canvas, Video Watermark, AES-128', 'Secure LMS examination portal with active anti-cheat surveillance.', 'منصة تعليمية متطورة لمكافحة الغش وتأمين الاختبارات الإلكترونية.', 'Anti-Cheat Fullscreen & Tab Tracking | Dynamic Forensic Watermarks | Secure Video Player', './assets/images/project-1.jpg', 4],
                    ['enactus', 'ENACTUS HTI Organization Hub 👥', 'web development, enterprise & systems', 'Enterprise Systems / Social Entrepreneurship', '92%', 'Laravel, Livewire, MySQL, Alpine.js, Tailwind CSS', 'Organizational management platform for university entrepreneurship teams.', 'منصة إدارية رقمية لتنظيم فرق العمل والمشاريع التنموية.', 'Team Operations Dashboard | Project Milestone Tracking | Impact Measurement', './assets/images/project-enactus.png', 5],
                    ['dual-core', 'Dual-Core Hub: Academic & Agency OS ⚡', 'applications, enterprise & systems', 'Cross-Platform / Electron & Flutter Hub', '93%', 'Flutter, Electron, Node.js, SQLite, Dart, REST API', 'Multi-tenant academic and agency workspace operating system.', 'منظومة إنتاجية شاملة للمؤسسات الأكاديمية والشركات التقنية.', 'Cross-Platform Unified Core | Offline SQLite Synchronization | Custom Desktop Widgets', './assets/images/project-dual-core.png', 6],
                    ['plantguard', 'PlantGuardAI: Crop Disease Diagnostics 🌿', 'ai & machine learning, applications', 'AI & Machine Learning / Computer Vision', '94%', 'Python 3.11, TensorFlow, Keras, OpenCV, FastAPI, React', 'Computer vision deep learning model for real-time crop disease diagnosis.', 'نظام ذكاء اصطناعي لتشخيص أمراض النباتات والمحاصيل الزراعية.', 'ResNet Deep Learning Classifier | Real-time Leaf Diagnostics | Field Prescription Generator', './assets/images/project-plantguard.png', 7],
                    ['hotelflow', 'HotelFlow: Visual Database & PMS 🏨', 'applications, enterprise & systems', 'Desktop & Enterprise / Visual Database PMS', '93%', 'Electron, React 19, TypeScript, SQLite, Canvas Room Grid', 'Visual hospitality property management and interactive room floor planner.', 'نظام إدارة فنادق تفاعلي بخرائط رقمية للغرف والنزلاء.', 'Interactive Floor Plan Editor | Real-time Booking Calendar | Cashier Shift Accounting', './assets/images/project-hotelflow.png', 8],
                    ['logistics', 'Logistics & Warehouse Management ERP 📦', 'web development, enterprise & systems', 'Enterprise Systems / Supply Chain ERP', '94%', 'PHP 8, MySQL, Bootstrap 5, Barcode Engine, Chart.js', 'Supply chain and warehousing inventory management ERP.', 'نظام لوجستي وإداري متكامل لإدارة المستودعات وحركات الشحن.', 'Batch Lot & Expiry Tracking | Multi-Warehouse Stock Balance | Automated Dispatch Notes', './assets/images/project-logistics.png', 9],
                    ['cyber-finance', 'Cyber Finance Pro Max 💳', 'web development, enterprise & systems', 'Web & Fintech / Banking Micro-Accounting', '91%', 'PHP 8, MySQL, Chart.js, HTML5/CSS3, Financial Ledger', 'Commercial multi-currency accounting and expense ledger.', 'منظومة مالية ومحاسبية لحساب الأرباح والديون والتدفقات النقدية.', 'Double-Entry Financial Ledger | Multi-Currency Conversion | Cash Flow Telemetry', './assets/images/project-cyber-finance.png', 10],
                    ['geminidash', 'GeminiDash Pro: AI Dataset Explorer 📊', 'ai & machine learning, web development', 'AI & Machine Learning / Generative AI', '92%', 'Next.js 15, React 19, TypeScript, Google Gemini 1.5 Pro API', 'Natural language data analysis with Google Gemini LLM reasoning.', 'لوحة تحليلات ذكية للملفات والبيانات بالذكاء الاصطناعي التوليدي.', 'Gemini LLM Reasoning Engine | Automatic Chart Synthesis | CSV/JSON Ingestion', './assets/images/project-geminidash.png', 11],
                    ['sesame-shoes', 'Sesame Shoes: Luxury Footwear E-Commerce 👟', 'web development', 'Web Development / Luxury E-Commerce', '90%', 'React 19, Vite, Tailwind CSS, Express, SQLite', 'High-performance interactive footwear store with cart and checkout.', 'متجر تجارة إلكترونية تفاعلي سريع ومودرن لبيع الأحذية.', 'Instant Filter & Size Matrix | Smooth Checkout Workflow | Mobile-First UI', './assets/images/project-sesame-shoes.png', 12],
                    ['goshat', 'GoShat AI: Desktop NLP Intelligent Assistant 🤖', 'ai & machine learning', 'AI & Machine Learning / Python NLP', '88%', 'Python, Scikit-Learn, TF-IDF NLP, Cosine Similarity, CustomTkinter', 'Arabic conversational desktop AI assistant using TF-IDF & Cosine Similarity.', 'مساعد ذكي للمحادثة باللغة العربية للكمبيوتر بتقنيات معالجة اللغات.', 'TF-IDF Intent Matching | Arabic NLP Stemmer | Offline Desktop GUI', './assets/images/project-3.jpg', 13],
                    ['unitrack', 'Unitrack: University Academic OS 📚', 'web development, enterprise & systems', 'Web Development / Next.js Academic OS', '91%', 'Next.js 15, React 19, TypeScript, Prisma ORM, SQLite/PostgreSQL', 'Full-stack university tracking system managing semesters, tasks & GPA.', 'نظام أكاديمي متكامل لطلاب الجامعات لتنظيم المواد والمعدل التراكمي.', 'App Router Architecture | Type-Safe Prisma ORM | Recurring Weekly Timetable', './assets/images/Unitrack University Academic Operating System.jpg', 14],
                    ['game-hit', 'Android Game Hit Prediction & Analytics 🎮', 'ai & machine learning', 'AI & Machine Learning / Data Science', '90%', 'Python, Jupyter, Pandas, NumPy, Scikit-Learn, Seaborn', 'Exploratory data analysis & hit classification on 10,150 mobile games.', 'دراسة علمية ونماذج تعلم آلة للتنبؤ بنجاح الألعاب على متجر جوجل بلاي.', '10,150 Mobile Games Analyzed | Linear Revenue Regression | Logistic Hit Classifier', './assets/images/project-4.png', 15],
                    ['elmajiku-hub', 'Elmajiku Code Hub: Developer Platform 💻', 'web development, applications', 'Developer Tools / Code Playground & Hybrid', '89%', 'HTML5, CSS3, JavaScript, CodeMirror, Web Audio API', 'Interactive web code editor, snippets library and offline developer workbench.', 'منصة ومحرر أكواد تفاعلي في المتصفح مع أدوات للمطورين.', 'Syntax Highlighting Playground | Quick Code Snippet Vault | Zero-Dependency', './assets/images/project-6.png', 16],
                    ['ai-medassist', 'AI MedAssist: Clinical Decision Support 🩺', 'ai & machine learning, applications', 'AI & Machine Learning / Medical Imaging AI', '96%', 'Python 3.12, PyTorch, TorchVision, MONAI, Grad-CAM, FastAPI', 'Clinical AI platform for chest X-ray and CT multi-label pulmonary diagnostics.', 'نظام ذكاء اصطناعي طبي لتشخيص وتصنيف أمراض الصدر والأشعة السينية.', 'Chest X-Ray Multi-Label Classifier | Grad-CAM Heatmaps | DICOM Telemetry', './assets/images/project-ai-medassist.png', 17],
                    ['predictiq', 'PredictIQ: AIoT Predictive Maintenance ⚙️', 'ai & machine learning, enterprise & systems', 'AI & Machine Learning / AIoT Maintenance', '95%', 'Python 3.12, Scikit-Learn, XGBoost, LSTM, MQTT, IoT Telemetry', 'AIoT industrial predictive maintenance analyzing vibration & thermal telemetry.', 'منصة صيانة تنبؤية صناعية ذكية لرصد الاهتزازات وحساب العمر الافتراضي.', 'Real-time IoT Telemetry Stream | Anomaly Detection & RUL | XGBoost & LSTM Models', './assets/images/project-predictiq.png', 18],
                    ['agrisense-ai', 'AgriSense AI: Precision Agriculture 🌾', 'ai & machine learning, applications', 'AI & Machine Learning / AgriTech IoT', '93%', 'Python 3.12, IoT Soil Sensors, Computer Vision, FastAPI, PyTorch', 'Precision agriculture integrating soil NPK telemetry & aerial crop vision.', 'منصة زراعة دقيقة تدمج مستشعرات التربة والري الذكي مع الرؤية الحاسوبية.', 'Soil Chemistry Telemetry | Climate-Adaptive Irrigation Scheduling | Yield Forecasting', './assets/images/project-agrisense.png', 19],
                    ['r2k-gaming', 'R2K Gaming Lounge & Cyber Cafe OS 🎮', 'applications, enterprise & systems', 'Desktop & Enterprise / Electron & Gaming Kiosk', '96%', 'React 19, TypeScript, Electron, Socket.IO, Express, Tailwind CSS', 'Dual client/server cyber cafe OS with sub-second billing & Windows lockdown.', 'منظومة إدارية متكاملة لصالات الألعاب بحساب التكلفة اللحظية وقفل الويندوز.', 'Dual Client/Server Architecture | Sub-Second Socket.IO Sync | Windows Kiosk Guard', './assets/images/project-r2k-gaming.png', 20],
                    ['albeek-pos', 'Albeek Restaurant & Fast Food POS System 🍗', 'applications, enterprise & systems', 'Desktop & POS Systems / React 19 & Electron POS', '94%', 'React 19, TypeScript, Electron, SQLite, ESC/POS Thermal Printing', 'High-volume fast-food restaurant POS with table status & kitchen display.', 'نظام كاشير ونقاط بيع للمطاعم وشاشات المطبخ والطباعة الحرارية السريعة.', 'Touchscreen Fast-Food Ordering | Table Floor Map | Direct ESC/POS Printing', './assets/images/project-albeek-pos.jpg', 21],
                    ['gaza-pos', 'Gaza POS: Multi-Branch Supermarket & Retail ERP 🛒', 'applications, enterprise & systems', 'Desktop & Retail Systems / Electron & Hardware ERP', '95%', 'Electron, React, better-sqlite3, Tailwind CSS, RS232 Scale API', 'Supermarket retail POS with RS-232 digital weight scale integration.', 'نظام كاشير وسوبر ماركت متكامل مربوط بموازين الوزن الرقمية وقارئ الباركود.', 'Sub-Millisecond Barcode Lookup | RS-232 Serial Port Scale Driver | Shift Z-Reports', './assets/images/project-gaza-pos.jpg', 22],
                    ['randvoo-pos', 'RandVoo POS: Mobile Phone Maintenance ERP 📱', 'applications, enterprise & systems', 'Desktop & Maintenance ERP / Electron & Node.js', '93%', 'Electron, Node.js, SQLite, HTML5/CSS3, Thermal Receipt Printer', 'Smartphone store POS with IMEI diagnostics and repair workbench.', 'نظام مخصص لمحلات الهواتف ومراكز الصيانة لتتبع أجهزة العملاء برقم IMEI.', 'Repair Workbench with IMEI Tracking | Spare Parts Deduction | Thermal Barcode Labels', './assets/images/project-randvoo-pos.png', 23],
                    ['elmajiku-radius', 'ElMajiku Radius: ISP Hotspot & Bandwidth Billing 📡', 'web development, enterprise & systems', 'Web & Networking / PHP 8 & MikroTik RouterOS API', '96%', 'PHP 8, MySQL, MikroTik RouterOS API, Bootstrap 5, Chart.js', 'Carrier-grade ISP and hotspot management with direct MikroTik API control.', 'منظومة سحابية لإدارة شبكات الإنترنت والهوت سبوت والربط المباشر مع مايكروتك.', 'MikroTik RouterOS API Integration | Hotspot Voucher Automation | WhatsApp Bot Alerts', './assets/images/project-elmajiku-radius.png', 24],
                    ['hti-attendance', 'HTI Faculty Attendance & Student Portal 🎓', 'applications, enterprise & systems', 'Mobile & Academic Systems / Flutter 3 & PHP REST', '94%', 'Flutter 3, Dart, PHP REST API, MySQL, GPS Geofencing, Rotating QR', 'Anti-fraud university attendance system with cryptographic dynamic QR codes.', 'تطبيق هاتف وبوابة للمعهد التكنولوجي العالي بالحضور الذكي عبر كود QR و GPS.', 'Anti-Fraud Dynamic Rotating QR | GPS Geofencing Perimeter | Academic Schedule Portal', './assets/images/project-hti-attendance.jpg', 25],
                    ['hackrox', 'HackROX: Interactive Cybersecurity & Linux Terminal 🛡️', 'web development, applications', 'Web & Cybersecurity / Vanilla JS & Terminal Engine', '92%', 'HTML5 Canvas, CSS3 Cyberpunk, JavaScript ES6+, Linux Shell Engine', 'Interactive cyberpunk Linux terminal emulator with 500+ security tools.', 'منصة تعليمية ومحاكي طرفية Linux في المتصفح مع أكثر من 500 أمر أمني مصنف.', 'In-Browser Linux Terminal Emulator | Matrix Digital Rain Canvas | 500+ Security Tools', './assets/images/project-hackrox.png', 26]
                ];

                $insProj = $pdo->prepare("INSERT INTO `projects` 
                    (`project_id`, `title`, `category`, `category_title`, `experience_pct`, `tech_tags`, `description`, `description_ar`, `highlights`, `image_url`, `sort_order`) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

                foreach ($initialProjects as $p) {
                    $insProj->execute($p);
                }
            }

            $status = "success";
            $message = "تم تهيئة قاعدة البيانات بنجاح! تم إنشاء الجداول وحساب المدير وتصدير المشاريع الـ 26 بالكامل.";
        } catch (Exception $e) {
            $status = "error";
            $message = "حدث خطأ أثناء التهيئة: " . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تهيئة قاعدة بيانات البورتفوليو | Youssef Mahmoud</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        body { background: #070913; color: #e2e8f0; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; }
        .card { background: #0f172a; border: 1px solid rgba(6, 182, 212, 0.3); border-radius: 16px; padding: 32px; max-width: 540px; width: 100%; box-shadow: 0 10px 35px rgba(0,0,0,0.6); }
        .header { text-align: center; margin-bottom: 24px; }
        .icon { font-size: 42px; margin-bottom: 12px; }
        h1 { font-size: 22px; color: #22d3ee; margin-bottom: 6px; }
        p { font-size: 13px; color: #94a3b8; line-height: 1.6; }
        .info-box { background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 14px; margin: 18px 0; font-size: 13px; }
        .info-row { display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dashed rgba(255,255,255,0.06); }
        .info-row:last-child { border: none; }
        .info-label { color: #64748b; }
        .info-val { color: #38bdf8; font-family: monospace; font-weight: 600; direction: ltr; }
        .btn { display: block; width: 100%; padding: 14px; border: none; border-radius: 10px; background: linear-gradient(135deg, #06b6d4, #3b82f6); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 15px rgba(6, 182, 212, 0.4); text-align: center; text-decoration: none; }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(6, 182, 212, 0.6); }
        .alert { padding: 14px; border-radius: 10px; margin-bottom: 18px; font-size: 13px; font-weight: 600; line-height: 1.5; }
        .alert-success { background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); }
        .alert-error { background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); }
        .login-link { display: inline-block; margin-top: 14px; color: #22d3ee; text-decoration: none; font-size: 13px; font-weight: 600; }
        .login-link:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="card">
        <div class="header">
            <div class="icon">⚡</div>
            <h1>تهيئة قاعدة بيانات البورتفوليو</h1>
            <p>سيقوم هذا المثبت بإنشاء جداول (المشاريع، الزوار، المديرين) تلقائياً واستيراد المشاريع الـ 26 السابقة.</p>
        </div>

        <?php if (!empty($message)): ?>
            <div class="alert alert-<?= $status ?>">
                <?= htmlspecialchars($message) ?>
            </div>
            <?php if ($status === 'success'): ?>
                <div style="text-align: center; margin-bottom: 16px;">
                    <a href="login.php" class="btn">الانتقال للوحة التحكم (Login) 🚀</a>
                </div>
            <?php endif; ?>
        <?php endif; ?>

        <div class="info-box">
            <div class="info-row">
                <span class="info-label">المستضيف:</span>
                <span class="info-val"><?= DB_HOST ?></span>
            </div>
            <div class="info-row">
                <span class="info-label">قاعدة البيانات:</span>
                <span class="info-val"><?= DB_NAME ?></span>
            </div>
            <div class="info-row">
                <span class="info-label">المستخدم الافتراضي:</span>
                <span class="info-val">admin</span>
            </div>
            <div class="info-row">
                <span class="info-label">كلمة المرور الافتراضية:</span>
                <span class="info-val">youssef_admin_2026</span>
            </div>
        </div>

        <form method="POST">
            <button type="submit" name="run_setup" class="btn">بدء التهيئة واستيراد المشاريع 🚀</button>
        </form>

        <div style="text-align: center; margin-top: 14px;">
            <a href="login.php" class="login-link">لديك حساب بالفعل؟ تسجيل الدخول</a>
        </div>
    </div>
</body>
</html>
