<?php
$m = mysqli_connect('localhost', 'root', '', 'elibrary');
if (!$m) {
    echo 'DBERR:' . mysqli_connect_error() . PHP_EOL;
    exit(1);
}
$res = mysqli_query($m, "SELECT id, username, email, password, full_name, role, is_active FROM users LIMIT 10");
if (!$res) {
    echo 'QERR:' . mysqli_error($m) . PHP_EOL;
    exit(1);
}
while ($r = mysqli_fetch_assoc($res)) {
    echo json_encode($r) . PHP_EOL;
}
