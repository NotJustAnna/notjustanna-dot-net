---
title: "Expose a curious child to a .bat file."
description: "I learnt to program because of Minecraft. Not from Java, though: from a three-line .bat file that lied to the game about where %APPDATA% was, and from a mod that hid an entire Lua manual inside a block game's wiki."
pubDate: 'Dec 11 2026'
category: ramblings
---

Minecraft didn't know what a modpack was.

For all it cared, it was going to read `%APPDATA%\.minecraft`, come hell or high water. One game, one folder. Want a second modpack? You had two choices.

Either you renamed folders around, so `.minecraft` became `.minecraft-somethingsomething` and whatever you wanted to play that day got slotted in as the real one.

Or you were sane (or someone sane helped you), and you had a `Start_Modpack.bat`:

```bat
@echo off
set APPDATA=%CD%
start "" Minecraft.exe
```

The last post ended on "Mine was Minecraft." It was. I did eventually learn Java, reflection shenanigans and all, but that came later. I started with two completely unrelated things.

---

## Eight Words

For 99% of people, that file was an icon. "Show file extensions" is off by default, so Windows dresses a `.bat` up as something you run, and you run it, and Minecraft opens with the right mods, and that's the end of it.

I was the lucky 1% with file extensions on. So I saw `.bat`, googled it, and found out it was a text file. I opened it.

There's... eight words? That's it? What do they mean?

[SS64](https://ss64.com/nt/) knew. It's a reference for every command `cmd.exe` understands, one page each, with examples, written by someone who clearly assumed you'd be fine. `@echo off` stops the window from narrating itself. `set` changes an environment variable, but only for this window and whatever it starts. `start` starts.

Which means Minecraft, launched from that window, asked Windows where `%APPDATA%` was, and Windows said: right here, in this folder. The `.minecraft` inside it was the only one the game would ever see. It never found out it had been lied to.

And Pandora's box was open.

I was a silly kid, so the obvious next step was one launcher for all of them. Every modpack got an ID number, and the script asked me which one I wanted. Something like this:

```bat
@echo off
:menu
cls
echo 1) Magitech 1.4.7
echo 2) Tekkit 1.2.5
echo 3) ComputerCraft 1.3.2
echo 4) Thaumcraft 1.2.5
set /p ID=Modpack (1-4): 
if "%ID%"=="1" set PACK=Magitech
if "%ID%"=="2" set PACK=Tekkit
if "%ID%"=="3" set PACK=ComputerCraft
if "%ID%"=="4" set PACK=Thaumcraft
if not defined PACK goto menu
set APPDATA=%CD%\%PACK%
start "" Minecraft.exe
```

`set /p` prompts. `if` checks. `goto` jumps. That's a menu, user input, validation and a loop. I didn't know any of those words. I just knew it worked, and that I'd made it.

I now say half confidently that if you expose a curious enough child to a `.bat` file, you're bound to get a programmer in return.

---

## Played Dirty

The second one is where it should have been obvious to everyone that thirteen-year-old me was going to be a programmer.

[ComputerCraft](https://tweaked.cc/) is a mod that puts computers in Minecraft. Actual computers, running Lua, with a terminal, a filesystem, and turtles: little robots that mine and build whatever program you hand them.

ComputerCraft played dirty.

Its wiki, long dead now, documented in the same place both how every block and item worked *and* the entire API of the Lua engine underneath. You looked up how to craft a turtle, and the next link over was `turtle.dig()`. And worst of all, examples. Ready-to-run code, the kind you copy, run, break and fix.

It was the `.bat` file's eight words all over again, supercharged with an actual scripting language that exposed you to, honestly, way too many programming concepts. Tables. Functions as values. Rednet, which is networking. Coroutines, because `os.pullEvent()` is a `coroutine.yield()` wearing a hat, and sooner or later you need to know why your program froze.

Thirteen. In a block game.

---

## Perfectly Cromulent

I feel like we're in weird times.

On one hand, the on-ramp has never been better. You can write a single `.html` file with a `<script>` tag and, honestly? Chrome runs a perfectly cromulent JavaScript. When I was snorting Lua inside a block game, your best bet on a `.html` page was ES3, because IE8 was still everywhere. ES3 is a thing most companies currently consider a workplace hazard. Thankfully.

Hades ships its gameplay as `.lua` files sitting right there in the install folder. The [Kindle I jailbroke](https://notjustanna.net/post/jailbreaking-my-kindle-was-the-easy-part/) keeps its entire personality in `.lua` files you're allowed to open. Minecraft itself grew datapacks, where a function is an `.mcfunction` file with one command per line, which feels batchy in the best odd way.

On the other hand, it feels like scripting is dying.

By the time you'd explained to me that I needed `powershell -ExecutionPolicy Bypass -File .\script.ps1`, teen me would have called it boring and gone back to playing Minecraft or watching Teen Titans.

And that's if you even get that far. Double-click a `.ps1` and Windows opens it in Notepad. To actually run it, you right-click and pick "Run with PowerShell". Teen me would have taken one look at that and gone "you have to right click, then left click, to *run* it? That's wrong." PowerShell: useless. Case closed.

In JavaScript land, everything gets rolldown'd into a `.js` file that is frankly runic, and sometimes even compiled into a single binary with `bun build --compile`, or shipped with an entire Chromium stapled to it, just for shits and giggles.

JavaScript still has "script" right there in the name. We just stopped treating it like one. A `.min.js` file is that taken to its maxima: strip the comments, minify, mangle every name down to `a`, `b` and `e`, obfuscate on top for good measure, so it can't be reverse-engineered. The bundle comes out smaller to ship and "safer" from malicious actors.

And from curious ones.

`Start_Modpack.bat` was the program, the documentation and the tutorial at once, and the only thing standing between a kid and all three was a checkbox in Folder Options.

---

SS64 is still up. The `.bat` file still runs. File extensions are still hidden by default.

Turn them on. For the kids.

> The ComputerCraft wiki lives on in the [Wayback Machine](https://web.archive.org/web/20261112072824/https://www.computercraft.info/wiki/Main_Page).
