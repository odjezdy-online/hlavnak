---
title: "Informace o projektech odjezdy.online"
date: "2025-07-08T14:18:01.271Z"
updated: "2026-11-21T18:00:00.000Z"
author: "mxnticek"
permalink: "/informace-o-projektech-odjezdyonline/"
publiiId: 38
templateEngineOverride: "md"
---

## 1\. Proč vůbec projekt vznikl?

Projekt odjezdy.online vznikl cca 3 dny po předplacení ChatGPT Plus (tedy 19.12.2023), jelikož jsem chtěl vidět, jak si AI poradí s vytvořením stránky která by ukazovala polohu autobusů, a odesílání polohy autobusů na specifický email. Ano, sice už Arriva má tuto funkci, ale já jsem chtěl, prostě aby to i mohlo odesílat tu polohu autobusu emailem. Cca dva týdny jsem dolaďoval kód, aby byl pěkný. (Na začátku to bylo prostě nepřehledné.)

**Původně byly odjezdy.online na doméně odjezdy.plainrock127.xyz (doména přesměruje na tuto doménu), protože jsem neměl jinou doménu. Ale mezitím mi v prosinci došlo od WEDOSu, že mám od nich dárky, a tam byl dárek ve formě domény v .xyz, .online, .fun atd. zdarma na rok, takže jsem založil odjezdy.online :)**

## 2\. Co na odjezdy.online je dnes?

Původní ARRIVA tracker a DelayTrackery pro Bílinu a Most už neběží. Všechno nahradila aplikace [Odjezdy Online](https://app.odjezdy.online): živé odjezdy a mapa vozidel v reálném čase (PID, DÚK, IDOL, ČD/SŽ a další), mimořádnosti, vizitky vozidel a oběhy. Staré adresy arriva., bilina. a most.odjezdy.online na ni přesměrují.

K aplikaci patří i [veřejné API](https://app.odjezdy.online/api/v2/) a MCP server pro AI asistenty. Vedle toho běží [Euroklíč Mapa](https://euroklic.odjezdy.online) a [Odjezdy OS](https://github.com/odjezdy-online/odjezdy-system), ze kterého má tenhle web svůj vzhled. Celý seznam je na stránce [Projekty](/projekty/).

## 3\. Na čem to jede?

Tento web (blog) je statický, generovaný přes Eleventy a hostovaný na Cloudflare Pages. Předtím byl dělaný v Publii, ale byl zbytečně těžký. Vzhled je převzatý z Odjezdy OS: buď LED tabule BUSE, nebo LCD tablo PID, přepnout jde dole na stránce.

Aplikace Odjezdy Online a ostatní služby jedou na mém serveru. Pokuď chcete aby to bylo stabilní, podpořte mě lol

## 4\. Jak z toho vydělávám peníze?

Nijak moc. AdSense a Ezoic stránku několikrát vyhodnotily jako "low value content", krypto reklamy od aads.com jsem s novým webem odstranil. Od prosince 2026 tu jsou reklamy sítě Adcash a měření návštěvnosti přes Google Analytics, ale jen pokud je ve spodní liště povolíte.

Pokuď budete chtít přispět, můžete přes Patreon, Ko-fi, PayPal nebo krypto, všechno je na stránce [Projekty](/projekty/). Za všechno jsem vděčný, i za sdílení této stránky!
