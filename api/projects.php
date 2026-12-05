<?php
/**
 * Projects API Endpoint
 * Returns JSON of all active portfolio projects ordered by sort_order
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../admin/config.php';

$pdo = getDbConnection();
if (!$pdo) {
    http_response_code(503);
    echo json_encode(["status" => "error", "message" => "Database connection unavailable"]);
    exit;
}

try {
    $stmt = $pdo->query("SELECT * FROM `projects` WHERE `is_active` = 1 ORDER BY `sort_order` ASC, `id` ASC");
    $projects = $stmt->fetchAll();

    echo json_encode([
        "status" => "success",
        "count" => count($projects),
        "data" => $projects
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
