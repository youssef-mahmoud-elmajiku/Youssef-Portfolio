<?php
/**
 * Database Configuration & Global Settings
 * Connected to InfinityFree MySQL Server
 */

// Database Credentials
define('DB_HOST', 'sql309.infinityfree.com');
define('DB_NAME', 'if0_39017904_youssef_db');
define('DB_USER', 'if0_39017904');
define('DB_PASS', 'cabo1295');
define('DB_CHARSET', 'utf8mb4');

// Establish PDO Connection
function getDbConnection() {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
        ];
        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            // Log error internally and show safe message
            error_log("Database Connection Error: " . $e->getMessage());
            return null;
        }
    }
    return $pdo;
}

// Session Configuration for Admin
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Authentication Check
function checkAdminAuth() {
    if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
        header('Location: login.php');
        exit;
    }
}
