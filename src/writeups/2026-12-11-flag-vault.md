# Flag Vault — Débordement de tampon sur la pile

J’ai terminé **Flag Vault**, une room TryHackMe consacrée aux débordements de tampon. Le programme demande uniquement un nom d’utilisateur, mais sa condition de connexion vérifie quand même un mot de passe. C’est cette incohérence qui m’a fait remonter de la condition vers la lecture de l’entrée. [Voir la room Flag Vault](https://tryhackme.com/room/hfb1flagvault)

## Où se trouve la faille ?

Voici les lignes de `login()` qui lisent le nom d’utilisateur dans le code du challenge.

```c
char username[100] = "";

printf("Username: ");
gets(username);
```

La saisie du mot de passe est commentée. La seule lecture active passe donc par `gets(username)`, qui lit jusqu’au saut de ligne sans connaître la taille du tableau. Avec une chaîne C, les 100 octets doivent contenir à la fois le texte et son octet nul final.

Une entrée trop longue peut donc écrire au-delà de `username` et corrompre l’état de la pile. Ici, cette corruption a un impact sur la logique de connexion, qui compare encore les deux chaînes avec `strcmp`. Autre défaut dans le même code, le mot de passe attendu est inscrit en clair dans le programme.

## Ce que j’ai appris sur la pile

La déclaration `char username[100]` indique la capacité du tableau. L’ordre des déclarations et l’alignement ne suffisent pas à déduire le placement réel des variables dans le binaire. Le compilateur peut introduire du remplissage ou organiser les variables différemment selon la compilation.

La lecture et la comparaison ont aussi des règles distinctes. `strcmp` s’arrête au premier octet nul d’une chaîne. Une comparaison correcte n’apporte donc aucune garantie sur la manière dont la saisie précédente a été écrite en mémoire.

## Comment je corrigerais le programme

Je remplacerais `gets` par une lecture bornée et je rejetterais une ligne si sa fin n’a pas été lue. Par exemple, avec `username` déclaré comme un tableau local et les en-têtes `<stdio.h>` et `<string.h>` inclus :

```c
if (fgets(username, sizeof username, stdin) == NULL) {
    return;
}

size_t end = strcspn(username, "\n");
if (username[end] != '\n') {
    fputs("Entrée invalide ou trop longue.\n", stderr);
    return;
}
username[end] = '\0';
```

La lecture bornée règle l’écriture hors du tableau. La logique d’authentification doit aussi être revue pour vérifier un identifiant et un secret réellement fournis, avec un mot de passe vérifié par un mécanisme dédié plutôt qu’une valeur en clair dans le code.
