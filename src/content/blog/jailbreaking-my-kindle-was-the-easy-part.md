---
title: 'Jailbreaking my Kindle was the easy part.'
description: "A Kindle showed up for my birthday. I softbricked it half-following a tutorial written for anyone, unbricked it with a zero-byte file, and then found out the jailbreak was the easy part."
pubDate: 'Dec 10 2026'
category: tech
heroImage: '../../assets/blog/kindle.jpg'
---

A Kindle showed up for my birthday. Kindle 11th gen, the 2024 one, 16GB.

I'm not new to ebooks, just to e-ink. Google Play Books, then Moon+ Reader, both on my phone. I once read something like five volumes of *Ascendance of a Bookworm* over one Carnaval break.

I like e-ink. I like `.epub` files. I like my hardware running my software.

Two out of three, out of the box. As birthday presents go, that's a correct one.

---

## Doors and Windows

I'd spent enough time around ebook people to know the doors: MTP it over the cable, let [Calibre](https://calibre-ebook.com/) handle it, or email the file to the address Amazon assigns your Kindle. Plenty of doors.

They're side doors, though. A Kindle is cheap because Amazon subsidizes it, which makes it less of an ebook reader and more of a storefront, with instant delivery of readable goods you bought but don't technically own.

[The internet](https://www.youtube.com/watch?v=Qtk7ERwlIAk) [had also made sure](https://www.youtube.com/shorts/R7JgV3a59fc) [I knew](https://www.youtube.com/watch?v=__Qvcaf_yes) [about the window](https://www.youtube.com/shorts/BJzZdRhgc7U). People jailbreak Kindles to strip the DRM off books bought from Amazon (which I'm all for), to get rid of the ads Amazon beams onto the lock screen, or just on principle.

That last one is 100% me. I didn't buy a Nintendo Switch until I was 100% sure it could be hardware-modded and run Ubuntu if I wanted it to. (Spoiler: I did, and I mostly used Ubuntu to log in to some pretty nasty [captive portals](https://en.wikipedia.org/wiki/Captive_portal) at work.)

---

## Worse Decisions Than Mine

Kindles are mainstream devices. The people who own one are readers first, not tech people, and in 2026 a reader is more likely to be a woman, because somewhere along the way reading got filed under feminine and the boys got sent off to sports or CompSci instead.

So the Kindle jailbreak tutorials are written so the most liberal arts white girl can follow them. And it's great.

I opened one, and I half-followed it.

In my defence, I half-knew something the tutorial didn't cover. You can, and should, jailbreak a Kindle *before* it finishes setup, because setup (the Out of Box Experience, or OOBE) gets online and forces an update, and updates are where jailbreaks go to die. The tutorials were written for Kindles that had finished their OOBE long ago. Mine hadn't.

So I improvised the half the tutorial didn't cover. Half-knowing, it turns out, is not knowing.

OOBE. Update Error 10. OOBE.

Update Error 10.

OOBE.

Softbricked, in a loop.

(Update Error 10 typically means the firmware file is corrupted, incomplete, or doesn't match your device model. Given what I'd been doing to it, fair.)

Which is how I ended up reading the [Kindle Modding](https://kindlemodding.org/) Discord server for far longer than I'd planned to. The official instructions were one half of the fix. The other half was every answer the regulars had patiently typed out for people who had, somehow, made worse decisions than me. I read those like case law.

The unbrick, when it came, was downright funny. Plug it in, MTP an empty file named `DO_FACTORY_RESTORE` onto the storage root.

Zero bytes. That's the whole spell. The Kindle sees it on boot, takes the hint, and wipes itself. Which means somewhere at Amazon, a developer wrote something like `if exists("$mtpRoot/DO_FACTORY_RESTORE") doFactoryRestore();` into the Kindle's boot sequence, and it shipped. The boring door, the one I'd skipped for the window, was the one that got me back in the house.

Second attempt. Official guide on one side, precedent on the other. Jailbroken Kindle.

(For the people who care: captive portal to `;demo` to Shadow, plus BypassOOBE.)

Yes, a captive portal. I used to boot Ubuntu on a Switch to get *through* captive portals. This time one got me *into* a Kindle. Consistent, at least. (I didn't even have to [get off the couch to find one](https://notjustanna.net/post/every-claro-router-has-a-second-job/).)

And since no updates ever got the chance to happen, I'm told this means I can buy a book from Amazon and strip its DRM. I don't know how. I haven't bought a book to find out. It's nice knowing the door is there.

---

## Someone Copied Debian's Homework

Jailbroken Kindle. Now what?

The search bar, apparently.

```
;kpm update
```

This feels familiar.

```
;kpm install jobterm
```

Someone [copied Debian's homework](https://kindlemodding.org/jailbreaking/whats-next/installing-homebrew.html#:~:text=If%20you%20are%20familiar%20with%20package%20managers%20such%20as%20apt%2Dget%2C%20this%20will%20be%20very%20simple%20to%20you.) here. Also, jobterm is apparently the app you want installed for the moment your Kindle is about to become a potato, because it ships an SSH server.

```
;kpm install kterm
```

A terminal, because underneath it all a Kindle is Linux plus a JVM. Wait a second. This *also* feels familiar. Did Amazon copy Android's homework?

The Kindle shipped in 2007 with Linux and Java already inside. Android shipped in 2008. Linux plus Java on ARM was simply the right answer in 2007, and Google went on to prove it on a few billion phones. So, no.

```
;kpm install koreader
```

[KOReader](https://koreader.rocks/) is, by community consensus, *the app*. Better than Amazon's own reader in every way that matters.

I opened it.

Oh. It's ugly. Why does anyone use this?

---

## Not Exactly Opinionated

So I skimmed wikis and subreddits, looking at everyone else's KOReader screenshots and wondering why theirs looked so much nicer than mine.

KOReader, it turns out, is not exactly opinionated. At heart it's a file browser and a reader, and everything else is your problem, in the form of plugins. Like, seven of them. Written in Lua, because KOReader itself is Lua, running on LuaJIT.

I half-followed [this setup post](https://www.reddit.com/r/koreader/comments/1w9afgu/finally_sharing_my_setup_in_detail/).

Fonts first. It recommends FS Me and Merriweather, and Merriweather was already my EPUB font of choice, so both went in. It also recommends Hugeicons. I couldn't be bothered. Maybe in a future fit of boredom.

Simple UI did most of the heavy lifting.

This is not a Kindle ricing tutorial. Have your own opinions.

Seven plugins later, it has a better UI than Amazon's. It isn't close.

Then you open an EPUB. An EPUB is a zip file full of HTML and XML wearing a book costume, which means every single thing about how it renders is a setting, and KOReader hands you all of them.

Margins, which I have opinions on. Hyphenation, on which my opinion is no. The status bar, where my opinions are mostly Google Play Books'. Configuring a corner tap for a full-screen refresh was my personal eureka moment. Half an hour, gone, and the page finally looks right.

Then you learn that a tap only changes the setting for *this* book. To make it the default, you long-press.

Second time is the charm.

---

## Convert to MOBI and Back

I met Calibre by accident. I had an EPUB, Google Play Books was rejecting it for some reason, and the internet's answer was: "Download Calibre, import the book, convert it to, like, MOBI and back to EPUB. Calibre usually fixes whatever the bug is."

The internet was perfectly right. It would be another couple of years before I learnt that an EPUB is a zip file with a `META-INF` folder (1.2.5 Minecraft modding flashbacks), some XML, some HTML and some pictures.

What I didn't understand back then was why Calibre was so hellbent on keeping the book in its little workspace, instead of handing me back the file so I could send it to my phone and read it on Google Play Books.

I get it now.

Google Play Books is also a walled garden.

Calibre wants to manage your books because it's expecting a whole family: a horde of Kindles, Kobos, and phones and tablets running apps like Moon+ Reader, all talking to it over USB, over "send email", over OPDS. It's a de facto ebook organizer and provider, and it's great at it.

It also stands ready to convert an EPUB to MOBI or AZW3 because, for most of the Kindle's life, a stock Kindle wouldn't open an EPUB at all. Amazon only started accepting them in 2022, through Send to Kindle, by converting them on their end. Drop one on a stock Kindle over USB today and it still won't open it.

For the jailbroken Kindle, it's OPDS. Calibre runs a content server, the content server speaks [OPDS](https://en.wikipedia.org/wiki/Open_Publication_Distribution_System), and KOReader speaks it right back. (Install OPDS Plus for this. It's a great upgrade over the built-in OPDS plugin.) The library on my desktop shows up on the Kindle as a catalog. Tap a book. It's there.

After half an hour of margins, it's almost too frictionless.

---

I'm enjoying my Kindle. I haven't bought a book from Amazon yet. I might, one day. The door is there.

What stays with me is that tutorial. It's written so anyone can follow it, and anyone does, and at the other end there's a reader whose entire personality lives in `.lua` files you're allowed to open. Some liberal arts white girl is going to follow it, get annoyed at a margin, open a plugin, and change one number. Then another.

That's how it starts. Mine was Minecraft.

And a middle finger to Amazon is always a great day.

> Cover photo by [@felirbe](https://unsplash.com/@felirbe) on [Unsplash](https://unsplash.com)
