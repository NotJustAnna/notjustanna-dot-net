---
title: 'On trusting Bluesky, with asterisks'
description: "I don't trust Bluesky, the company. I do trust ATProto, the protocol. The distance between those two is measured in asterisks."
pubDate: 'Jun 15 2026'
updatedDate: 'Dec 15 2026'
category: ramblings
---

I do not trust Bluesky to moderate a social network. I'm on it anyway.

Those are two different sentences about two different things. One is about a company. The other is about a protocol that, on paper, doesn't need the company. "On paper" is where protocols go to lie to you, so I went and checked.

---

## Waffles

In August 2025, [multiple trans users were suspended for criticizing JK Rowling](https://www.advocate.com/transgender/bluesky-jk-rowling-2673905189). One of them was Jessie Earl, whose flagged post read, in full, "I also wish ill on JK Rowling." Moderation classified that as "threats of violence and incitement of self-harm."

Meanwhile, users had been [petitioning to ban Jesse Singal](https://techcrunch.com/2024/12/13/bluesky-is-at-a-crossroads-as-users-petition-to-ban-jesse-singal-over-anti-trans-views-harassment/) since December 2024. He kept his account.

When users raised this with the CEO, on the platform, in October 2025, [the response was a quote-post](https://bsky.app/profile/jay.bsky.team/post/3m25esnq4t22y). One word.

"WAFFLES."

It was not a typo. It was a meme, deployed to declare user safety off-topic. TechCrunch [has the short version](https://techcrunch.com/2025/10/05/waffles-eat-bluesky/). Nico Mara-McKay [has the long one, with receipts](https://plutopsyche.medium.com/blueskys-ceo-meltdown-how-leadership-continues-to-fail-its-most-marginalized-users-8bfa7a8824b4), and the long one is worth your time.

So, no. I don't trust the company.

---

## The Middle Step

It's very easy to keep going from there. Bluesky moderates badly, the identity layer is mostly Bluesky, therefore the identity layer is moderated badly, therefore your account is hostage.

Clean. The middle step is where it falls apart.

Your account on ATProto lives in a PDS, a Personal Data Server: your posts, your follows, your records, all of it. Most people's PDS is run by Bluesky. Yours doesn't have to be. And if it isn't, Bluesky's moderation stops at Bluesky's door. They can throw you out of their app. They can't reach into a server they don't run and take your account with them.

That's not a marketing claim, it's just how the thing is built.

There's a bag of asterisks included, though.

---

## A Bag of Asterisks

**(\*) As long as Bluesky doesn't ban you from their relay.**

A relay aggregates everyone's repos into one firehose that apps subscribe to. It *could* refuse to carry you. As far as I can tell, it never has. Not once. The relay has stayed a dumb pipe, which is exactly what you want a relay to be. (\*\*)

**(\*) As long as other apps don't volunteer to honor Bluesky's bans.**

This is the scary one. In the days after WAFFLES, [one user was reportedly banned](https://bsky.app/profile/rvbdrm.com/post/3m2jxe5ly722x) from "basically all ATproto apps/projects." I went digging, and I can't find a single case of a non-Bluesky app deferring to Bluesky's list. Nobody went "oh, *they* banned you? say no more."

**(\*) As long as your PDS isn't Bluesky's.**

So someone else runs it, or you do. They fail differently.

### Somebody Else's Server

A PDS hosts *all* your data, and gigabytes cost money. [Periwinkle](https://periwinkle.social/plans), the best commercial independent I've found, gives you 500MB free and charges $4 a month for 5GB. That's an ocean, right up until it's your cat photos.

Then there's [Eurosky](https://eurosky.tech/): a Dutch non-profit giving out free accounts on Hetzner in Germany, with no storage limit that I can find written down anywhere. I genuinely cannot find the catch. For a free thing run by a non-profit, that *is* the catch. "Free" is a sentence with an expiry date, and someone else holds the pen.

So the exit is either a downgrade you pay for, or a gift you don't control.

### Your Own

Oracle will give you an ARM VM with 2 cores and 12GB of RAM for $0 a month, with an actual computer's worth of disk attached. You're reading this off one. Yes, that's also "free", and yes, [I know exactly who holds that pen](https://notjustanna.net/post/it-was-in-fact-oracles-problem/).

If you'd rather be a customer, [GalaxyGate's cheapest Lightning VPS](https://galaxygate.net/hosting/vps/) is $3 a month for 15GB of NVMe. Still cheaper *and* bigger than $4 for 5GB. Of course it is.

It's a container and a domain and an afternoon, right up until it goes down. [The spec](https://atproto.com/specs/account) asks the network to leave your account alone for a while, so you don't vanish. But you can't *write* anything new, and anything that has to come straight from your PDS is unreachable until you're back.

Which is a delightful property if you also log into things with it. The day your PDS falls over is the day you need the repo that deploys it, and you really don't want [that repo behind a login that needs your PDS](https://notjustanna.net/post/self-hosting-everything-including-the-single-point-of-failure/). Chicken, meet egg, meet the egg's sysadmin locked out of the henhouse.

---

## Asterisks, All The Way Down

The relay thing, **(\*\*)**, only matters if the apps you care about depend on *Bluesky's* relay. And they don't have to! There are multiple relays now. Multiple jetstreams. You can run your own, or point at someone else's, and the official one becomes *a* relay instead of *the* relay.

Take [Tangled](https://tangled.org/), a git forge built on ATProto. In June, it sat on Bluesky's relay and jetstream. Now its services read from an index Tangled runs itself. The CI runner [still defaults to Bluesky's](https://tangled.org/docs/reference/spindle-config/), but that's one environment variable away from not being true.

---

## Can, Will

The standard reassurance is "if Bluesky does wrong, the community will route around them."

Will it, though? I want to believe it. But the entire history of the internet is a series of "someone made everyone else's life materially worse, and then nothing happened." The exits can all be there, documented, three dollars a month or less, and everyone can still be standing in the lobby when it matters.

The protocol did its job. It made leaving possible. Making people leave was never in the spec.

---

I trust that the network *can* route around Bluesky.

*Will* is the asterisk.
