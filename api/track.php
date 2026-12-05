<?php
/**
 * Visitor Telemetry & Analytics Tracking Endpoint
 * Logs Device Type, OS, Browser, Screen Resolution, IP, Country, City, and ISP/Organization
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../admin/config.php';

// Extract Client IP
function getClientIp() {
    $ipKeys = ['HTTP_CF_CONNECTING_IP', 'HTTP_X_FORWARDED_FOR', 'HTTP_CLIENT_IP', 'REMOTE_ADDR'];
    foreach ($ipKeys as $key) {
        if (!empty($_SERVER[$key])) {
            $ipList = explode(',', $_SERVER[$key]);
            $ip = trim($ipList[0]);
            if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
                return $ip;
            }
        }
    }
    return $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
}

// Parse Device and OS from User Agent
function parseUserAgent($ua) {
    $deviceType = 'Desktop';
    $deviceModel = 'PC / Workstation';
    $os = 'Unknown OS';
    $browser = 'Unknown Browser';

    // 1. Device Type & Model
    if (preg_match('/iPhone/i', $ua)) {
        $deviceType = 'Mobile';
        $deviceModel = 'Apple iPhone';
    } elseif (preg_match('/iPad/i', $ua)) {
        $deviceType = 'Tablet';
        $deviceModel = 'Apple iPad';
    } elseif (preg_match('/Android/i', $ua)) {
        $deviceType = preg_match('/Mobile/i', $ua) ? 'Mobile' : 'Tablet';
        // Extract Model if possible
        if (preg_match('/;\s*([^;]+)\s+Build/i', $ua, $matches)) {
            $deviceModel = trim($matches[1]);
        } else {
            $deviceModel = 'Android Device';
        }
    } elseif (preg_match('/Macintosh|Mac OS X/i', $ua)) {
        $deviceType = 'Desktop';
        $deviceModel = 'Apple Mac';
    } elseif (preg_match('/Windows/i', $ua)) {
        $deviceType = 'Desktop';
        $deviceModel = 'Windows PC';
    } elseif (preg_match('/Linux/i', $ua)) {
        $deviceType = 'Desktop';
        $deviceModel = 'Linux Machine';
    }

    // 2. Operating System
    if (preg_match('/Windows NT 10.0/i', $ua)) $os = 'Windows 10/11';
    elseif (preg_match('/Windows NT 6.3/i', $ua)) $os = 'Windows 8.1';
    elseif (preg_match('/Windows NT 6.1/i', $ua)) $os = 'Windows 7';
    elseif (preg_match('/Mac OS X ([\d_]+)/i', $ua, $m)) $os = 'macOS ' . str_replace('_', '.', $m[1]);
    elseif (preg_match('/Android ([\d\.]+)/i', $ua, $m)) $os = 'Android ' . $m[1];
    elseif (preg_match('/OS ([\d_]+) like Mac OS X/i', $ua, $m)) $os = 'iOS ' . str_replace('_', '.', $m[1]);
    elseif (preg_match('/Linux/i', $ua)) $os = 'Linux';

    // 3. Browser
    if (preg_match('/Edge|Edg\/([\d\.]+)/i', $ua, $m)) $browser = 'Microsoft Edge ' . ($m[1] ?? '');
    elseif (preg_match('/SamsungBrowser\/([\d\.]+)/i', $ua, $m)) $browser = 'Samsung Internet ' . ($m[1] ?? '');
    elseif (preg_match('/Chrome\/([\d\.]+)/i', $ua, $m)) $browser = 'Google Chrome ' . explode('.', $m[1])[0];
    elseif (preg_match('/Firefox\/([\d\.]+)/i', $ua, $m)) $browser = 'Mozilla Firefox ' . explode('.', $m[1])[0];
    elseif (preg_match('/Safari\/([\d\.]+)/i', $ua, $m) && !preg_match('/Chrome/i', $ua)) $browser = 'Apple Safari';

    return [$deviceType, $deviceModel, $os, $browser];
}

// Read JSON Payload if sent
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true) ?? [];

$ip = getClientIp();
$ua = $_SERVER['HTTP_USER_AGENT'] ?? ($data['ua'] ?? 'Unknown');
list($deviceType, $deviceModel, $os, $browser) = parseUserAgent($ua);

$screenResolution = $data['screen'] ?? null;
$page = $data['page'] ?? ($_SERVER['HTTP_REFERER'] ?? '/');
$referrer = $_SERVER['HTTP_REFERER'] ?? ($data['referrer'] ?? null);

// IP Geolocation & Company / ISP Lookup
$country = 'Unknown';
$city = 'Unknown';
$ispOrg = 'Unknown';
$isCorporate = 0;

if ($ip !== '127.0.0.1' && $ip !== '::1') {
    // Query fast IP API (ip-api.com) with 1.5s timeout
    $ctx = stream_context_create([
        'http' => [
            'timeout' => 1.5,
            'ignore_errors' => true
        ]
    ]);
    $geoJson = @file_get_contents("http://ip-api.com/json/{$ip}?fields=status,country,city,isp,org,as", false, $ctx);
    if ($geoJson) {
        $geo = json_decode($geoJson, true);
        if (isset($geo['status']) && $geo['status'] === 'success') {
            $country = $geo['country'] ?? 'Unknown';
            $city = $geo['city'] ?? 'Unknown';
            $ispOrg = !empty($geo['org']) ? $geo['org'] : ($geo['isp'] ?? 'Unknown');

            // Heuristic check: is it an enterprise / cloud / corporate network?
            $corporateKeywords = ['ltd', 'inc', 'corporation', 'telecom', 'technology', 'solutions', 'software', 'hosting', 'datacenter', 'aws', 'google', 'microsoft', 'oracle', 'university', 'bank'];
            foreach ($corporateKeywords as $kw) {
                if (stripos($ispOrg, $kw) !== false) {
                    $isCorporate = 1;
                    break;
                }
            }
        }
    }
}

// Log into Database
$pdo = getDbConnection();
if ($pdo) {
    try {
        $stmt = $pdo->prepare("INSERT INTO `visitors` 
            (`ip_address`, `device_type`, `device_model`, `operating_system`, `browser`, `screen_resolution`, `country`, `city`, `isp_org`, `is_corporate`, `visited_page`, `referrer`)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$ip, $deviceType, $deviceModel, $os, $browser, $screenResolution, $country, $city, $ispOrg, $isCorporate, $page, $referrer]);
        echo json_encode(["status" => "success", "logged" => true]);
        exit;
    } catch (Exception $e) {
        error_log("Analytics log failed: " . $e->getMessage());
    }
}

echo json_encode(["status" => "error", "message" => "Database unavailable"]);
