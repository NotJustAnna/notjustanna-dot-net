---
title: "It Was, In Fact, Oracle's Problem"
description: 'Oracle quietly halved the Always Free Ampere A1 tier: 4 OCPU / 24GB down to 2 / 12. Free-tier VMs over the limit get stopped. PAYG VMs over the limit get billed. Resize before they resize you.'
pubDate: 'Jun 15 2026'
updatedDate: 'Dec 24 2026'
category: ramblings
---

In March I wrote, in a now-deleted post, about Oracle handing out four ARM cores and 24GB of RAM for free, forever:

> The fact that Oracle is giving this hardware away to get people onto their platform is, frankly, their problem.

Reader, they agreed.

As of today, the Always Free Ampere A1 allocation is **2 OCPUs and 12GB of RAM**. It used to be 4 and 24. They halved it. The same cut, said in the unit that makes it sound less like one: 1,500 OCPU-hours and 9,000 GB-hours a month, down from 3,000 and 18,000.

---

## The Announcement, In Full

There was no announcement. No blog post, no email, no banner in the console telling anyone the deal changed under them. Someone noticed the docs said something different than they used to, and that was the entire communication strategy. Some of Oracle's own pages still showed the old numbers while the new ones were already live.

The free tier got cut in half via a quiet documentation edit. Which is, I have to admit, a very *Oracle* way to do it.

---

## Stopped, Or Billed

Amusement aside, here are the two things that actually matter, because they have a date on them and the date is now.

If you're on a **pure free-tier account**: anything over the new limit gets stopped or reclaimed. Your 4-core VM is no longer a free VM. It's a VM running on borrowed time, and the time is up. It *will* be shut down.

If you're on **Pay-As-You-Go** (and a lot of people went PAYG specifically to get out from under free-tier paper cuts), anything over the limit bills. Your free VM quietly became a paid VM. You will get charged, people have confirmed this with Oracle support, and you will find out the way everyone finds out about a cloud bill. Size it down *before* the invoice, not after.

Free tier: you lose the VM. PAYG: you keep the VM and lose the money. Pick which one is about to happen to you and go fix it today.

---

## Cattle, As Promised

Let me tell how *insufferably smug* I feel right now.

I spent a week rebuilding this whole thing so the VM is *cattle*: nothing on the boot volume I care about, the entire environment in a versioned image, everything stateful sitting on a separate block volume. I did that because long-lived servers rot, not because I had any idea Oracle was about to do this.

But it turns out "the cloud silently changed the deal" is just another flavor of the same problem. Resizing from 4/24 to 2/12 is one number in Terraform and a `terraform apply`. The container doesn't know and doesn't care. The steward comes up, K3s finds its state on `/data` exactly where it left it, ArgoCD redeploys the world, and two and a half minutes later I have the same homelab on half the silicon. It's tighter --- 12GB is less room to be careless in --- but it runs.

That's the whole payoff of treating the box as disposable. When someone else changes the terms, you change one number. Nobody SSHes into anything at 2am.

---

Frankly, their problem. They solved it by making half of it yours.

You're probably late already. Go shrink your VM.

---

## Here, Have A VM

*(Added in December 2026.)*

If you don't have one of these yet, this is the entire free tier in one file: 2 OCPUs, 12GB of RAM, and a single 200GB disk.

```hcl
terraform {
  required_providers {
    oci = {
      source  = "oracle/oci"
      version = ">= 5.0.0"
    }
  }
}

provider "oci" {} # reads ~/.oci/config, region included

variable "tenancy_ocid" { type = string }
variable "ssh_public_key" { type = string }

data "oci_identity_availability_domains" "ads" {
  compartment_id = var.tenancy_ocid
}

data "oci_core_images" "ubuntu" { # newest first
  compartment_id           = var.tenancy_ocid
  operating_system         = "Canonical Ubuntu"
  operating_system_version = "26.04 Minimal aarch64"
  shape                    = "VM.Standard.A1.Flex"
  sort_by                  = "TIMECREATED"
  sort_order               = "DESC"
}

resource "oci_core_vcn" "this" {
  compartment_id = var.tenancy_ocid
  cidr_blocks    = ["10.0.0.0/16"]
  display_name   = "free"
}

resource "oci_core_internet_gateway" "this" {
  compartment_id = var.tenancy_ocid
  vcn_id         = oci_core_vcn.this.id
}

resource "oci_core_route_table" "this" {
  compartment_id = var.tenancy_ocid
  vcn_id         = oci_core_vcn.this.id

  route_rules {
    destination       = "0.0.0.0/0"
    network_entity_id = oci_core_internet_gateway.this.id
  }
}

resource "oci_core_security_list" "this" { # everything out, only SSH in
  compartment_id = var.tenancy_ocid
  vcn_id         = oci_core_vcn.this.id

  egress_security_rules {
    destination = "0.0.0.0/0"
    protocol    = "all"
  }

  ingress_security_rules { # one of these per open port
    protocol = "6"         # TCP
    source   = "0.0.0.0/0"
    tcp_options {
      min = 22
      max = 22
    }
  }
}

resource "oci_core_subnet" "this" {
  compartment_id    = var.tenancy_ocid
  vcn_id            = oci_core_vcn.this.id
  cidr_block        = "10.0.0.0/24"
  route_table_id    = oci_core_route_table.this.id
  security_list_ids = [oci_core_security_list.this.id]
}

resource "oci_core_instance" "this" {
  compartment_id      = var.tenancy_ocid
  availability_domain = data.oci_identity_availability_domains.ads.availability_domains[0].name
  display_name        = "free"
  shape               = "VM.Standard.A1.Flex"

  shape_config { # all of the free tier, as of the last time Oracle touched it
    ocpus         = 2
    memory_in_gbs = 12
  }

  source_details {
    source_type             = "image"
    source_id               = data.oci_core_images.ubuntu.images[0].id
    boot_volume_size_in_gbs = 200 # all of the free block storage
  }

  create_vnic_details {
    subnet_id        = oci_core_subnet.this.id
    assign_public_ip = true
  }

  metadata = {
    ssh_authorized_keys = var.ssh_public_key
  }

  lifecycle {
    ignore_changes = [source_details[0].source_id] # or a new Ubuntu image wipes your disk
  }
}

output "ssh" {
  value = "ssh ubuntu@${oci_core_instance.this.public_ip}"
}
```

Run `oci setup config` once, and then:

```bash
terraform init
terraform apply -var tenancy_ocid="ocid1.tenancy.oc1..example" -var ssh_public_key="$(cat ~/.ssh/id_ed25519.pub)"
```

Two things will bite you.

The first is `Out of host capacity`, which is Oracle for "everyone else wants a free VM too". Run it again. Then run it again. If your region has more than one availability domain, change that `[0]`.

The second is ports. Oracle's Ubuntu images ship with their own iptables rules that let SSH in and reject everything else, so opening port 443 in the security list is only half of opening port 443. The other half is in `/etc/iptables/rules.v4`, on the VM.

When Oracle changes the numbers again, they're both in `shape_config`.
