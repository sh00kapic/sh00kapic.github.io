# Flag Vault — Stack Buffer Overflow

I completed **Flag Vault**, a TryHackMe room about buffer overflows. The program only asks for a username, but its login condition still checks a password. That mismatch led me to trace the login check back to where the program reads its input. [View the Flag Vault room](https://tryhackme.com/room/hfb1flagvault)

## Where is the vulnerability?

These are the lines in the challenge’s `login()` function that read the username.

```c
char username[100] = "";

printf("Username: ");
gets(username);
```

The password prompt is commented out. The only active read is `gets(username)`, which reads up to a newline without knowing the array’s capacity. The 100 bytes must hold both the text and the terminating null byte of the C string.

An overly long input can write past `username` and corrupt stack memory. Here that corruption can affect the login logic, which still checks both strings with `strcmp`. The program also stores the expected password in plaintext.

## What I learned about the stack

The declaration `char username[100]` gives the array’s capacity. Declaration order and alignment alone tell you little about where the variables actually end up in the binary. The compiler can insert padding or arrange variables differently depending on the build.

Reading and comparing strings also follow different rules. `strcmp` stops at the first null byte in a string. A successful comparison tells you nothing about whether the earlier read stayed within the array.

## How I would fix the program

I would replace `gets` with a bounded read and reject a line if its ending was never read. This example assumes that `username` is a local array and that `<stdio.h>` and `<string.h>` are included.

```c
if (fgets(username, sizeof username, stdin) == NULL) {
    return;
}

size_t end = strcspn(username, "\n");
if (username[end] != '\n') {
    fputs("Invalid input or line too long.\n", stderr);
    return;
}
username[end] = '\0';
```

The bounded read prevents writes outside the array. The authentication logic also needs to check both credentials supplied by the user and verify the password through a dedicated mechanism that avoids storing it in plaintext in the code.
