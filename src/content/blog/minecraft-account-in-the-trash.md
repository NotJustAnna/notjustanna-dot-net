---
title: 'I wish I could throw my Minecraft account in the trash.'
description: "Minecraft is how I learnt to program. Since then, it hid the diamonds at Y=-58, started breaking my mods every drop, and spent 2026 filing takedowns, one of them from Microsoft to Microsoft."
pubDate: 'Dec 21 2026'
category: ramblings
---

I wish I could throw my Minecraft account in the trash.

I can't, technically. It isn't a Minecraft account anymore. In 2020 Mojang announced every Mojang account would be migrated to a Microsoft account, and by 2022 that wasn't a suggestion. So what I'd actually be throwing out is a Microsoft account that happens to own Minecraft. There's a class action in Sweden about that now. It comes back later in this post, holding a mod.

This is the game I [learnt to program because of](https://notjustanna.net/post/expose-a-curious-child-to-a-bat-file/). That's what makes this so annoying.

---

## The Other Side of 1.7

When 1.7 dropped, I was all for it. New biomes everywhere: mesas, roofed forests, mega taigas, whole forests of birch (that last one matters later). Somewhere, older players were complaining that their worlds didn't look like that anymore. I was not one of them.

I'm one of them now.

Not because I hate new stuff. I say this as someone who really enjoyed the Nether and End updates, of all things. Here's the tally since:

| Update | Verdict |
|---|---|
| Nether Update (Bastions included) | Loved it |
| The End updates | Loved them |
| Tricky Trials (the Trial Chambers) | Kinda like it |
| The Copper Age | Fine ig |
| Tiny Takeover | idk, cute ig |
| The Garden Awakens (the Pale Garden) | What the fuck was that |
| Chase the Skies (the Happy Ghast) | WTH |
| Chaos Cubed | Still confused about the weirdass sulfur cube |

None of those made the game unplayable to me. Caves & Cliffs did.

Caves & Cliffs rewrote where ore lives. Every ore got its own height band, densest in the middle and thinning out at both ends, so iron moved up into the mountains and diamonds sank to the bottom of the world: they're [most common at Y=-58 and Y=-59](https://minecraft.wiki/w/Diamond_Ore), a few blocks above bedrock, in deepslate, which takes twice as long to break as stone.

Then the generator got shy. Ore now has a chance to *skip generating* if it would touch air. For a regular diamond blob, that chance is [one in two](https://minecraft.wiki/w/Ore_(feature)). So the caves got bigger than they've ever been, and emptier than they've ever been, because half the diamonds that would have been sitting on a cave wall were quietly never placed. The game wants you down at -58, in the dark, digging a straight tunnel through slow rock.

I now hate the "mining" part of a game which has Mine as its first of two words.

---

## Semver, Respectfully

Modding Minecraft was always version-locked. Everyone knew that. The deal was at least readable: `1.x` was a big update and broke everything, `1.x.y` was a patch and mostly didn't.

Then came drops. Starting in 2024, Mojang shipped content updates as patch numbers, and the patch numbers started breaking everything. NeoForge said it plainly when 1.21.2 came out: ["with Minecraft's new development policy, minor updates often come with large internal technical changes"](https://neoforged.net/news/21.2release/), and told modders to keep maintaining 1.21.1. By 1.21.9, Fabric was flagging a rename of `Entity#getWorld` that hit ["almost all mods"](https://fabricmc.net/2025/09/23/1219.html). In a patch.

So Mojang fixed the numbers instead. [1.21.11 was the last "1." version](https://minecraft.wiki/w/Version_formats). There is no 1.22. It's 26.1, 26.2, 26.3, 26.4: year, drop, hotfix. The number stopped describing the code and started describing the calendar.

To be fair to them: 26.1 was also the first version to ship unobfuscated, which is the nicest thing Mojang has done for modders in a decade. Hold onto that. It doesn't last the post.

And now Vulkan. [26.4](https://minecraft.wiki/w/Java_Edition_26.4) went out on December 8th with Vulkan as the default graphics backend, no longer experimental, after seventeen years of OpenGL. I wanted this. OpenGL is deprecated on macOS and hasn't really moved in about nine years. It was the right call.

But at what cost? Mojang [said it themselves](https://www.minecraft.net/en-us/article/another-step-towards-vibrant-visuals-for-java-edition): mod updates will take longer, GPUs ten or more years old may not make it, and OpenGL gets removed once Vulkan is stable. Every mod that touches rendering just had the floor swapped out from under it, one drop after its last floor swap.

---

## Who Am I to Say

Look. I don't play on anarchy servers, and I don't care about them. I personally think they're servers full of heartless people. But who am I to say how they should enjoy their game.

On July 15, 2026, Mojang [added 6b6t to the official server blocklist](https://www.6b6t.org/en/blog/minecraft-banned-6b6t). The server didn't go anywhere; Mojang's authentication servers just refuse to let your client join it. According to 6b6t, 2b2t and a couple of others got the same ultimatum and added restrictions to stay off the list. 6b6t didn't. Instead it shipped AnarchyMod, an open-source Fabric mod that joins anyway.

On September 17, [the DMCA notice](https://github.com/github/dmca/blob/master/2026/09/2026-09-17-mojang.md) arrived. It's filed by "Mojang AB, a subsidiary of Microsoft Corporation." It cites the MINECRAFT trademark, fifteen copyright registrations for "artwork and character designs featured in the game", the EULA, and anti-circumvention, on the grounds that "We use Azure Active Directory sign in with license checks to prevent unauthorized access to our application."

GitHub's own processing note is my favourite part. It "did not find sufficient information to determine a valid anti-circumvention claim," then found "other valid copyright claim(s)" anyway, and took down [the repository](https://github.com/6b6t/AnarchyMod) and fourteen forks. That link still answers with HTTP 451, Unavailable For Legal Reasons.

GitHub is owned by Microsoft. So a Microsoft subsidiary filed a takedown, with a Microsoft subsidiary, over a Microsoft login. And won. I have [defended this company in writing](https://notjustanna.net/post/microsoft-was-right/).

6b6t says they sent a counter-notice the same night. A counter-notice is not a strongly worded email. [GitHub's guide](https://docs.github.com/en/site-policy/content-removal-policies/guide-to-submitting-a-dmca-counter-notice) walks you through it: your name, your physical address, your phone number, a statement under penalty of perjury, and your consent to the jurisdiction of a US federal court, plus accepting service from the people you're counter-noticing. In exchange, [the law](https://www.law.cornell.edu/uscode/text/17/512) says the host puts your content back "not less than 10, nor more than 14, business days following receipt of the counter notice", unless the other side sues you first.

Fourteen business days from September 17 is October 7. On October 27, 6b6t posted that "40 days after our counter-notice, GitHub has not sent a single human reply."

The mod didn't wait. 6b6t says it now lives on [a server run by Kian Bröse](https://6b6t.kianbrose.com/), who co-runs [lawsuit.gg](https://lawsuit.gg/): "Minecraft: Consequences Edition", the class action against Mojang over the forced Microsoft account migration. Filed in Nacka tingsrätt on June 24, 2026. Mojang asked until March 16, 2027 to file its defence and got February 18. 1,464 participants, all of whom bought the game before December 2013, as minors, in the EU. I'm Brazilian. I'm rooting from the bleachers.

So the account I want to throw in the trash is being litigated, in Sweden, by the guy hosting the mod Microsoft took off Microsoft's GitHub.

---

## Birch Trees

AnarchyMod at least *was* about Minecraft.

On February 10, 2026, the Steam page for [Allumeria](https://store.steampowered.com/app/3516590), a voxel game by a solo developer, went down over a Microsoft DMCA claim, filed by Tracer.AI, the automated enforcement vendor Microsoft employs. The infringement was, [reportedly](https://www.gamesradar.com/games/open-world/dev-says-false-dmca-from-microsoft-got-their-sandbox-game-removed-from-steam-over-apparent-minecraft-copyright-all-because-of-a-screenshot-of-birch-trees), a screenshot of birch trees.

Someone tagged Jeb on Bluesky. [He replied](https://bsky.app/profile/jebox.bsky.social/post/3mejmlz7nss2h): "I wasn't aware so thank you. I'm investigating." The claim was withdrawn the next day. Jeb did the right thing, fast, in public. The system around him is the reason he had to.

On August 27, it was [Luanti's turn](https://blog.luanti.org/2026/08/27/luanti-dmca-tracer-ai/) (the open-source engine formerly known as Minetest). Google Play pulled the Android app over a Tracer.AI notice claiming "these products use copyrighted assets as outlined directly from the Minecraft game", citing the registration for Minecraft Java 1.9 and naming no actual assets. It was [rescinded on September 8](https://blog.luanti.org/2026/09/08/dmca-rescinded/). The last time Tracer.AI did this to Luanti, in 2023, the app stayed down for 46 days.

Luanti's post also dug up a Microsoft and University of Edinburgh research paper: "We prefer Luanti over Minecraft due to its open-source design and expressive Lua API."

Reader, Microsoft's own researchers picked the game Microsoft's vendor tried to delete.

In November, Mojang asked CurseForge and Modrinth to remove No Chat Reports and No Chat Restrictions, on player safety grounds. Not a DMCA this time, just a request. CurseForge complied. [Modrinth didn't](https://modrinth.com/mod/no-chat-reports), and No Chat Reports got an update for 26.4.1 on December 13th.

Same month, [according to the guy who ran a hobbyist server scanner](https://www.feed-the-mods.com/mojang-used-a-hobbyist-s-scanner-to-flag/), an account with a `@mojang.com` email had been searching his index for slurs in server descriptions, and the matches were landing on the blocklist. In his own test, private, whitelisted servers with mildly rude descriptions were blocked within a week. When Mojang asked him to extend the scanning to Bedrock, he shut the project down. Mojang hasn't said a word.

A game company that searches other people's port scans for rude MOTDs, blocklists servers, takes mods off forges, and pays a vendor to file takedowns against anything with a birch tree in it.

Fine. It's their game. It just isn't the one I learnt Lua in anymore.

---

I'm honestly considering buying a copy of either Allumeria, Vintage Story or Hytale.

Allumeria comes pre-reviewed. Microsoft looked at it in February and thought it was Minecraft.
