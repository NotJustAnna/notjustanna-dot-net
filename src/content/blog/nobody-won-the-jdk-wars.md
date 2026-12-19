---
title: 'Nobody Won the JDK Wars.'
description: "In 2019 the internet told me to delete every JDK I had before Oracle came for my CPU cores. Seven years and a dozen vendors later, the Java I trust most is whatever apt-get hands me."
pubDate: 'Dec 19 2026'
category: dev
heroImage: '../../assets/blog/jdk-wars.jpg'
---

One day you were downloading JDK 8 from a website with a coffee cup on it, unticking the [Ask Toolbar](https://en.wikipedia.org/wiki/Ask_Toolbar) box on the way out. The next, the entire internet was yelling at you to delete it.

Not upgrade it. Delete it. Every JDK, every JRE, on every machine, and replace them with... literally anything else? Otherwise Oracle would sue you for running them. Your JDK would snitch on you. And if you know anything about Oracle, you know they charge by the CPU core whenever they can.

I was way too deep in Java for this. Not professionally yet: I was 18, my Discord bots ran on a VPS, and that same year one of them [found a bug in the JDK itself](https://notjustanna.net/post/that-time-i-found-a-bug-in-the-jdk/). I had opinions about garbage collectors. I did not have a licensing department.

Under all the yelling, the actual rule was smaller. From January 2019, Oracle stopped giving away public updates to Java 8 for commercial use. Java 11 had already shipped under a license that wanted a subscription in production, and the subscription was priced per processor. Personal use and development stayed free. Nobody doing the yelling mentioned that part.

(This blog runs on an Oracle VM. For free. We have a complicated relationship.)

---

## Literally Anything Else

So you look around.

There's AdoptOpenJDK. Sounds friendly enough, and it was my pick for the longest time, mostly because it was the easiest one to explain. "So Java is weird now. It's technically OpenJDK, and you can use the AdoptOpenJDK team's builds." Most technically inclined people could make the jump from Java to JDK to OpenJDK to AdoptOpenJDK on their own. The name did the explaining for me.

Then there's... Amazon? Amazon is doing a JDK? [Corretto](https://aws.amazon.com/corretto/), announced in November 2018, free, long-term support included, built by the people who run it on Amazon's own services.

Then AdoptOpenJDK moves to the Eclipse Foundation, becomes [Adoptium](https://adoptium.net/), and starts calling its builds Eclipse Temurin. One project, three names, and my spiel didn't survive the rename. It became "well, the Eclipse guys, from the IDE? They have the better JDK." I wasn't taking sides. I was providing free tech support.

[Microsoft](https://learn.microsoft.com/java/openjdk/) releases one. The same Microsoft that [Sun sued in 1997](https://en.wikipedia.org/wiki/Microsoft_Java_Virtual_Machine) for shipping a Java that was a little too Microsoft. In 2021 it ships its own OpenJDK build, and nobody blinks.

Wait, there's [OpenJ9](https://eclipse.dev/openj9/) now?? IBM's J9, open-sourced at Eclipse. And unlike everything else so far, it isn't a rebuild of the same JVM. It's a different JVM.

[GraalVM](https://www.graalvm.org/) is the most controversial one, because it's Oracle's. The whole internet was fleeing Oracle's JDK, and the shiniest new JVM on the block came out of Oracle Labs. Its JIT compiler is written in Java. JavaScript, Python and Ruby run on the same VM. And Native Image compiles your Java ahead of time into a single binary that starts in milliseconds.

I tried it a couple of times. Native Image never managed to build anything that mattered to me.

Oracle built the most exciting JVM in years, charged for the fast version, gave the fast version away, and then [wandered off to run Python on it](https://blogs.oracle.com/java/post/detaching-graalvm-from-the-java-ecosystem-train).

Also Azul, BellSoft, SAP, Red Hat, Alibaba and Tencent, if you were wondering. I wasn't.

---

## LTS, Suddenly

In the middle of all this, Oracle kind of backtracks. But not really.

In 2021, Java 17 shipped under the [Oracle No-Fee Terms and Conditions](https://www.oracle.com/downloads/licenses/no-fee-license.html): *free* for production use again. Until one year after the next LTS release. Then the updates go back behind the subscription, and you get to have the conversation again, on a schedule.

In 2023, the subscription stopped being priced per processor. It's priced per employee now. Every employee. Including the ones who have never seen a JVM and never will.

Meanwhile, LTS is *suddenly* very important. Before the six-month release train, nobody said "LTS" about Java out loud. Now it's the first question anyone asks, and the answers got long. Java 8 came out in March 2014, and Oracle's [support roadmap](https://www.oracle.com/java/technologies/java-se-support-roadmap.html) keeps it on Extended Support until December 2030. Java 11 gets January 2032.

---

## Functionally Interchangeable

Reader, it was the same JDK. From Java 11 on, Oracle itself called its own JDK and its OpenJDK builds functionally interchangeable. Corretto, Temurin, Microsoft's, Azul's: all built from the same OpenJDK source, a backported patch here and there, a different logo on the installer. The war was fought over the license on the binary. Nothing inside it.

I've been doing this professionally since 2020, and for most of that the answer has been Corretto, for the least romantic reason available: most of my Java backends run on EC2. Amazon's JDK, on Amazon's machines. When something breaks there, I'd rather have exactly one company to be annoyed at.

The JVM only ever mattered once.

---

## Four Gigabytes

A production environment that wanted 32GB, twenty-something JVM services deep. Someone needed a disposable dev copy of it, and that copy had to fit on a 4GB EC2.

It was an opportunity, in the sense that nobody else wanted it.

Most of the shrinking came from not being production: a cut-out snapshot, not a copy. Aggressive-ish GC flags helped a bit more. The last stretch was OpenJ9's.

J9 grew up in IBM's embedded tooling long before it ran on servers, and it still behaves like it remembers being poor: a smaller baseline, classes shared between JVMs, idle memory handed back. HotSpot learnt the last two tricks eventually, with CDS and G1 uncommitting idle heap, but OpenJ9 does all three out of the box. Same services, same jars, a different JVM underneath.

It fit.

That's the only time in seven years that picking a JDK was about what was inside it.

---

The war ended, and nobody told me.

I asked what the best way to install Java on a server was, and the answer was "apt-get, ma'am."

I immediately blurted out "no, what PPA, or what official distribution that keeps a Debian repo..." and had to be reassured. No, ma'am. apt-get is fine now. It has been fine for a couple of major releases. You can just apt-get it. It's okay. Oracle won't sue your ass into bankruptcy.

It felt like coming out of the trenches.

`openjdk-*` packages have been in Debian and Ubuntu for well over a decade. For most of that time they were the off-brand Java: the one you installed, hit something weird with, and replaced with the real one from the coffee-cup website. Then the real one became a licensing question, and every vendor on Earth started shipping the same source the distros had been building all along.

So now, on a fresh box:

```console
$ sudo apt-get install openjdk-21-jdk
```

And I trust it.

Nobody won the JDK wars. The distros just outlasted everyone.

---

> Cover photo by [Michiel Leunens](https://unsplash.com/@leunesmedia) on [Unsplash](https://unsplash.com)
