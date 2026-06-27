<?php
$m = mysqli_connect('localhost', 'root', '', 'elibrary');
if (!$m) {
    echo 'DBERR:' . mysqli_connect_error() . PHP_EOL;
    exit(1);
}
$users = [
    [
        'username' => 'admin',
        'password' => password_hash('admin123', PASSWORD_BCRYPT),
    ],
    [
        'username' => 'user1',
        'password' => password_hash('user123', PASSWORD_BCRYPT),
    ],
    [
        'username' => 'user2',
        'password' => password_hash('user123', PASSWORD_BCRYPT),
    ]
];
foreach ($users as $user) {
    $stmt = mysqli_prepare($m, 'UPDATE users SET password = ? WHERE username = ?');
    mysqli_stmt_bind_param($stmt, 'ss', $user['password'], $user['username']);
    mysqli_stmt_execute($stmt);
    echo 'Updated ' . $user['username'] . ': ' . mysqli_stmt_affected_rows($stmt) . "\n";
    mysqli_stmt_close($stmt);
}
mysqli_close($m);
