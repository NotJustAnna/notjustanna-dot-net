---
title: "Oh Fuck, Tailscale's Venture Capital"
description: 'I self-hosted my way out of Tailscale, it locked me out of my own cluster, and I went back. Then I noticed who owns it.'
pubDate: 'Jul 21 2026'
category: ramblings
---

Tailscale is venture-backed.

Oh fuck.

I'd been busy being annoyed that Microsoft owns GitHub. Stay annoyed at a company's ownership structure for long enough and you start looking sideways at every other piece of infrastructure you depend on, asking the same question of it.

Most of it, I could replace. Tailscale, I'd already tried.

---

## Four Answers, Two Of Them Tailscale

Back then, I had K3s running on an OCI free-tier instance, and a question: how was I supposed to `kubectl` from somewhere that wasn't the node itself?

First answer: OpenVPN. I genuinely don't remember why I picked it over WireGuard (I suspect I was just wrong), but the friction showed up fast. Remembering to manually connect to a VPN before every `kubectl` command is a habit that survives about four days.

Second answer: Tailscale. Better. Peer-to-peer, mesh, no manual connect step.

Third answer: Headscale. Tailscale's protocol, self-hosted. This felt, at the time, perfect. I got `*.tailnet.notjustanna.net` as my internal namespace and I loved it.

---

## Then Headscale Died With Everything Else

I've [already told this story properly](/post/self-hosting-everything-including-the-single-point-of-failure/), so I'll keep it short here: the single point of failure happened, Headscale went down with it, and Headscale was specifically what `kubectl` used to reach the cluster. No Headscale, no way in, no way to fix the thing that would bring Headscale back.

The fix was a temporary OpenVPN connection, stood up just long enough to fix everything else, immediately followed by regret at having needed it. Fourth answer: back to Tailscale, hosted, someone else's problem now.

I'm still a little sad about `*.tailnet.notjustanna.net`. I don't get to have that anymore.

---

## HA-Hostile

And now the someone else has investors.

Okay. Math time. What would it take to leave again, properly this time? A single instance is a single point of failure by construction, and I'd already lived through what that costs me once. So: does Headscale do high availability?

It does not. [SQLite only, Postgres support dropped, single instance only](https://github.com/juanfont/headscale/issues/2695#issuecomment-3106637622). You could reasonably call it HA-hostile, and I mean that as a description, not an insult.

Which means the honest math points to: use Tailscale until the VC money runs out. I don't love that conclusion. I also haven't found a cheaper one that's actually true.

---

## Why Choose?

What I can do is need it less.

I [bought a new router, unhappily](/post/forcing-myself-to-buy-a-router/), and the point of buying it was OpenWrt. It does WireGuard. It also does OpenVPN. Yes, it also does Tailscale. See above.

So, for getting home: WireGuard as the primary tunnel, OpenVPN as the fallback, specifically for networks that are watching closely enough that a WireGuard handshake would stand out. "Can I reach my home network" now reduces to "is my router online", a much smaller, much more honest thing to depend on than a hosted coordination service.

That leaves Tailscale with the OCI instance.

---

## 1000 Minutes

Even there, I keep one eye on the meter. The whole premise of treating machines as cattle is that a long-lived node is still, in principle, disposable. Tailscale's free tier disagrees, quietly, by counting long-lived ephemeral nodes against a shared budget of 1000 minutes a month. That's 16 hours and 40 minutes.

It has never actually run out on me. I check anyway.

---

So I route as little through Tailscale as I can get away with, and it keeps working, and that's the arrangement.

I don't actually know what their bank account looks like right now. Neither do you. That's sort of the whole post.
