<?php

$path = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if ($path !== '/') {
    return false;
}

echo '<meta charset="UTF-8">';
echo '<h1>Index of /</h1><ul>';

foreach (scandir(__DIR__) as $file) {
    if (in_array($file, ['.', '..', 'router.php'])) continue;

    $isDir = is_dir(__DIR__ . '/' . $file);
    $icon = $isDir ? '📁' : '📄';
    $url = rawurlencode($file) . ($isDir ? '/' : '');

    echo '<li>' . $icon . ' <a href="' . $url . '" target="_blank">'
        . htmlspecialchars($file) . ($isDir ? '/' : '') . '</a></li>';
}

echo '</ul>';