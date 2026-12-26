---
title: "Pinning third-party scripts with SRI"
description: "Subresource Integrity stops the browser from running a CDN file that has changed. How to add it, and where it falls short."
date: 2026-12-26
tags: [guvenlik, performans]
sources:
  - title: "MDN: Subresource Integrity"
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity
  - title: "W3C: Subresource Integrity"
    url: https://www.w3.org/TR/SRI/
draft: true
---

Every third-party script on a page runs with the same privileges as the page's own code. If the server hosting the file is compromised, the changed code goes straight to the visitor's browser.

Subresource Integrity (SRI) narrows that risk: you write the hash of the file you expect into the HTML, and the browser compares the downloaded file against it.

![widget.js runs when its hash matches the integrity value and is blocked when it does not](/blog/ornek-yazi/sri-akisi.webp)

## How to add it

First, generate the hash of the file:

```bash
# Prefix the output with "sha384-"
openssl dgst -sha384 -binary widget.js | openssl base64 -A
```

Then put the value in the `integrity` attribute:

```html
<script
  src="https://cdn.example.com/widget-1.4.2.js"
  integrity="sha384-HASH_VALUE"
  crossorigin="anonymous"
></script>
```

### Why crossorigin?

When the file comes from another origin, the browser can only verify it if CORS allows access. If the server does not grant that, the script will not load.

## Where it falls short

| Case | Does SRI help? |
| --- | --- |
| A CDN file with a fixed version | Yes |
| A script whose content changes at the same address | No, every update breaks it |
| Files the script loads later | No, only the first file is verified |

> For a script that changes at the same address, the most robust option is to host the file yourself.

## A short checklist

- Is the script really needed?
- Does the address contain a version number?
- Are `integrity` and `crossorigin` both there?

For the generation step, go back to [How to add it](#how-to-add-it). In Turkish: [Üçüncü taraf script'leri SRI ile sabitlemek](/tr/blog/ornek-yazi).
