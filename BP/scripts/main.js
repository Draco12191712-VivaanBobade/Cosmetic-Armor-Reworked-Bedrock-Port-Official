import * as mc from "@minecraft/server"
import * as ui from '@minecraft/server-ui';
import idz from "./idz.js"

var w = mc.world
var s = mc.system
let SLOTS = [mc.EquipmentSlot.Head, mc.EquipmentSlot.Chest, mc.EquipmentSlot.Legs, mc.EquipmentSlot.Feet]
var propnames = ["car:h", "car:c", "car:l", "car:f"]
var names = ['helmet', 'chestplate', 'leggings', 'boots']
var thingz = {}
var t4p = {};
var xtra = -1
var mats = ["leather", "chainmail", "iron", "golden", "diamond", "netherite", "turtle", "copper"]
var lookTable_final = [{}, {}, {}, {}]
for (var i = 0; i < mats.length; i++) {
  lookTable_final[0][mats[i] + "_helmet"] = i + 2
  lookTable_final[1][mats[i] + "_chestplate"] = i + 2
  lookTable_final[2][mats[i] + "_leggings"] = i + 2;
  lookTable_final[3][mats[i] + '_boots'] = i + 2
}
lookTable_final[0]["carved_pumpkin"] = 10
lookTable_final[0]["skeleton_skull"] = 11; lookTable_final[0]["wither_skeleton_skull"] = 12
lookTable_final[0]["zombie_head"] = 13
lookTable_final[0]["creeper_head"] = 14
lookTable_final[0]["piglin_head"] = 15; lookTable_final[0]["dragon_head"] = 16; lookTable_final[0]["player_head"] = 17
lookTable_final[1]["elytra"] = 10
var ench2 = { protection: "protect.all", fire_protection: "protect.fire", feather_falling: "protect.fall", blast_protection: "protect.explosion", projectile_protection: "protect.projectile", respiration: "oxygen", aqua_affinity: "waterWorker", depth_strider: "waterWalker", frost_walker: "frostwalker", binding: "curse.binding", vanishing: "curse.vanishing", sharpness: "damage.all", smite: "damage.undead", bane_of_arthropods: "damage.arthropods", fire_aspect: "fire", looting: "lootBonus", efficiency: "digging", silk_touch: "untouching", unbreaking: "durability", fortune: "lootBonusDigger", power: "arrowDamage", punch: "arrowKnockback", flame: "arrowFire", infinity: "arrowInfinite", luck_of_the_sea: "lootBonusFishing", lure: "fishingSpeed", impaling: "tridentImpaling", riptide: "tridentRiptide", loyalty: "tridentLoyalty", channeling: "tridentChanneling", multishot: "crossbowMultishot", piercing: "crossbowPiercing", quick_charge: "crossbowQuickCharge", breach: "heavy_weapon.breach", density: "heavy_weapon.density", wind_burst: "heavy_weapon.windburst" }

function CONFIGGET() {
  var a = { keep: false, nohat: false }
  var b = w.getPackSettings()
  if (b["car:keep"] != undefined) a.keep = !!b["car:keep"]
  if (b["car:nohat"] != undefined) a.nohat = !!b["car:nohat"];
  return a
}

function gm2(p) {
  var x = p.getDynamicProperty("car:m")
  if (x == undefined) return { k: [false, false, false, false], h: {}, wl: false }
  return JSON.parse(x)
}
function sm2(p, m) { p.setDynamicProperty("car:m", JSON.stringify(m)) }

function strucName(p) {
  return "car:inv_" + p.id.replace("-", "n")
}

function findplace(p) {
  var d = p.dimension
  var yy = d.heightRange.min
  var xx = Math.floor(p.location.x), zz = Math.floor(p.location.z)
  for (var o = 0; o < 9; o++) {
    var b = d.getBlock({ x: xx + o, y: yy, z: zz })
    if (b && !b.getComponent("minecraft:inventory")) return b
  }
}

function savestuff(p) {
  var t = thingz[p.id]
  if (!t) return
  var b = findplace(p)
  if (!b) {
    s.runTimeout(function () { if (p.isValid) savestuff(p) }, 20)
    return
  }
  var oldd = b.permutation
  b.setType("minecraft:chest")
  var c = b.getComponent("minecraft:inventory").container
  for (var i = 0; i < 4; i++) c.setItem(i, t.it[i])
  if (w.structureManager.get(strucName(p))) w.structureManager.delete(strucName(p))
  w.structureManager.createFromWorld(strucName(p), b.dimension, b.location, b.location, { includeBlocks: true, includeEntities: false, saveMode: mc.StructureSaveMode.World })
  c.clearAll()
  b.setPermutation(oldd)
}

function loadStuffNow(p) {
  var id = p.id
  var t = thingz[id] = { it: [undefined, undefined, undefined, undefined], m: gm2(p), ok: false, v: false, sel: -1, op: false }
  if (!w.structureManager.get(strucName(p))) {
    t.ok = true
    doTheProps(p)
    return
  }
  var b = findplace(p)
  if (!b) {
    s.runTimeout(function () { if (p.isValid) loadStuffNow(p) }, 20)
    return
  }
  var oldd = b.permutation
  w.structureManager.place(strucName(p), b.dimension, b.location, { includeEntities: false })
  var inv = b.getComponent("minecraft:inventory")
  if (inv) {
    for (var i = 0; i < 4; i++) t.it[i] = inv.container.getItem(i)
    inv.container.clearAll()
  }
  b.setPermutation(oldd)
  t.ok = true
  doTheProps(p)
}

function doTheProps(p) {
  var t = thingz[p.id]
  for (var i = 0; i < 4; i++) {
    var x = t.it[i], v = 0, col = 10511680, gl = false
    if (t.m.k[i]) v = 1
    else if (x) {
      v = lookTable_final[i][x.typeId.replace("minecraft:", "")] || 1
      var dy = x.getComponent("minecraft:dyeable")
      if (dy) {
        var cc = dy.color || dy.defaultColor
        if (cc) col = Math.round(cc.red * 255) * 65536 + Math.round(cc.green * 255) * 256 + Math.round(cc.blue * 255)
      }
      var en = x.getComponent("minecraft:enchantable")
      if (en && en.getEnchantments().length > 0) gl = true
    }
    p.setProperty(propnames[i], v)
    p.setProperty(propnames[i] + "c", col)
    p.setProperty(propnames[i] + "g", gl)
  }
  s.sendScriptEvent("car:changed", JSON.stringify(makeObj(p)))
}

function makeObj(p) {
  var t = thingz[p.id]
  var o = { player: p.name, id: p.id, slots: [], hidden: t.m.h }
  for (var i = 0; i < 4; i++) {
    var x = t.it[i]
    o.slots.push({ slot: names[i], item: x ? x.typeId : "", amount: x ? x.amount : 0, name: x && x.nameTag ? x.nameTag : "", skin: !!t.m.k[i] })
  }
  return o
}

function fin(p) {
  savestuff(p)
  doTheProps(p)
  sm2(p, thingz[p.id].m)
}

function canGo(x, i) {
  if (!x) return false
  var e = x.getComponent("minecraft:enchantable")
  var sl = e ? e.slots : []
  var n = x.typeId
  if (i == 0) return sl.indexOf("ArmorHead") > -1 || sl.indexOf("CosmeticHead") > -1 || /helmet|_skull|_head$|carved_pumpkin/.test(n)
  if (i == 1) return sl.indexOf("ArmorTorso") > -1 || sl.indexOf("Elytra") > -1 || /chestplate|elytra/.test(n)
  if (i == 2) return sl.indexOf("ArmorLegs") > -1 || /leggings/.test(n)
  return sl.indexOf("ArmorFeet") > -1 || /boots/.test(n)
}

function isCursed(p, x) {
  if (!x || p.getGameMode() == mc.GameMode.Creative) return false
  var e = x.getComponent("minecraft:enchantable")
  if (!e) return false
  return e.getEnchantments().some(function (q) { return q.type.id.indexOf("binding") > -1 })
}

function showForm(p, f, cb, n) {
  n = n || 0
  f.show(p).then(function (r) {
    if (r.canceled && r.cancelationReason == ui.FormCancelationReason.UserBusy && n < 60) {
      s.runTimeout(function () { if (p.isValid) showForm(p, f, cb, n + 1) }, 5)
      return
    }
    cb(r)
  })
}

function getz(p, k, c, eq) {
  if (k < 4) return eq.getEquipment(SLOTS[k])
  if (k == 4) return eq.getEquipment(mc.EquipmentSlot.Offhand)
  if (k < 9) return thingz[p.id].it[k - 5]
  if (k < 40) return c.getItem(k - 4)
  return c.getItem(k - 40)
}

function setz(p, k, x, c, eq) {
  if (k < 4) return eq.setEquipment(SLOTS[k], x)
  if (k == 4) return eq.setEquipment(mc.EquipmentSlot.Offhand, x)
  if (k < 9) { thingz[p.id].it[k - 5] = x; return true }
  if (k < 40) { c.setItem(k - 4, x); return true }
  c.setItem(k - 40, x)
  return true
}

function okz(k, x) {
  if (k < 4) return canGo(x, k)
  if (k > 4 && k < 9) return canGo(x, k - 5)
  return true
}

function maxz(k, x) {
  if (k < 4 || (k > 4 && k < 9)) return 1
  return x.maxAmount
}

function iconOf(x, g) {
  if (xtra < 0) {
    xtra = 0
    for (var it of mc.ItemTypes.getAll()) if (it.id.indexOf("minecraft:") != 0 && !mc.BlockTypes.get(it.id)) xtra++
  }
  var n = x.typeId
  if (n.indexOf("minecraft:") != 0) return "textures/ui/car/what"
  var id = idz[n.slice(10)]
  if (id == undefined) return "textures/ui/car/what"
  if (id >= 256) id = id + xtra
  return "" + (id * 65536 + (g ? 32768 : 0))
}

function cell(x, sel) {
  if (!x) return ["#n" + (sel ? "s" : "n") + "zxx", ""]
  var en = x.getComponent("minecraft:enchantable")
  var ee = en ? en.getEnchantments() : []
  var g = ee.length > 0
  var d = "z"
  var du = x.getComponent("minecraft:durability")
  if (du && du.damage > 0) {
    var lv = Math.round(13 - du.damage * 13 / du.maxDurability)
    if (lv < 0) lv = 0
    if (lv > 13) lv = 13
    d = "abcdefghijklmn".charAt(lv)
  }
  var cc = "xx"
  if (x.amount > 9) cc = "" + x.amount
  else if (x.amount > 1) cc = "x" + x.amount
  var r = [{ text: "#" + (g ? "g" : "n") + (sel ? "s" : "n") + d + cc }]
  if (x.nameTag) r.push({ text: (g ? "§b§o" : "§o") + x.nameTag })
  else {
    r.push({ text: g ? "§b" : "§f" })
    r.push({ translate: x.localizationKey })
  }
  for (var q of ee) {
    var nn = q.type.id.replace("minecraft:", "")
    r.push({ text: "\n" + (nn == "binding" || nn == "vanishing" ? "§c" : "§7") })
    r.push({ translate: "enchantment." + (ench2[nn] || nn) })
    if (q.type.maxLevel > 1 || q.level > 1) {
      r.push({ text: " " })
      if (q.level <= 10) r.push({ translate: "enchantment.level." + q.level })
      else r.push({ text: "" + q.level })
    }
  }
  for (var l of x.getLore()) r.push({ text: "\n§5§o" + l })
  return [{ rawtext: r }, iconOf(x, g)]
}

function openCos(p) {
  var t = thingz[p.id]
  if (!t || !t.ok) { p.sendMessage({ translate: "car.ui.loading" }); return }
  if (t.op) return
  t.op = true
  var c = p.getComponent("minecraft:inventory").container
  var eq = p.getComponent("minecraft:equippable")
  var f = new ui.ActionFormData().title("car:cosarmor")
  for (var k = 0; k < 49; k++) {
    if (k > 8 && k < 13) {
      f.button(t.m.k[k - 9] ? "#1" : "#0")
      continue
    }
    var z = cell(getz(p, k, c, eq), t.sel == k)
    if (z[1]) f.button(z[0], z[1])
    else f.button(z[0])
  }
  f.button("#n")
  f.button(t.v ? "#1" : "#0")
  showForm(p, f, function (r) {
    t.op = false
    if (!p.isValid) return
    if (r.canceled) {
      t.sel = -1
      return
    }
    clicky(p, r.selection)
  })
}

function clicky(p, k) {
  var t = thingz[p.id]
  if (k == undefined) return
  if (k == 49) {
    t.sel = -1
    return
  }
  if (k == 50) {
    t.v = !t.v
    doViewThing(p, true)
    openCos(p)
    return
  }
  if (k > 8 && k < 13) {
    t.m.k[k - 9] = !t.m.k[k - 9]
    doTheProps(p)
    sm2(p, t.m)
    openCos(p)
    return
  }
  var c = p.getComponent("minecraft:inventory").container
  var eq = p.getComponent("minecraft:equippable")
  if (t.sel < 0) {
    var x = getz(p, k, c, eq)
    if (x && !(k < 4 && isCursed(p, x))) t.sel = k
  } else if (t.sel == k) t.sel = -1
  else movez(p, t.sel, k, c, eq)
  openCos(p)
}

function movez(p, a, b, c, eq) {
  var t = thingz[p.id]
  var A = getz(p, a, c, eq), B = getz(p, b, c, eq)
  if (!A) {
    t.sel = -1
    return
  }
  if (!okz(b, A)) return
  if (B && A.isStackableWith(B) && B.amount < maxz(b, B)) {
    var n = Math.min(A.amount, maxz(b, B) - B.amount)
    B.amount = B.amount + n
    if (!setz(p, b, B, c, eq)) return
    if (A.amount - n > 0) {
      A.amount = A.amount - n
      setz(p, a, A, c, eq)
    } else {
      setz(p, a, undefined, c, eq)
      t.sel = -1
    }
  } else if (!B) {
    var n2 = Math.min(A.amount, maxz(b, A))
    var C = A.clone()
    C.amount = n2
    if (!setz(p, b, C, c, eq)) return
    if (A.amount - n2 > 0) {
      A.amount = A.amount - n2
      setz(p, a, A, c, eq)
    } else {
      setz(p, a, undefined, c, eq)
      t.sel = -1
    }
  } else {
    if (A.amount > maxz(b, A) || !okz(a, B) || B.amount > maxz(a, B) || (b < 4 && isCursed(p, B))) return
    if (!setz(p, b, A, c, eq)) return
    if (!setz(p, a, B, c, eq)) {
      setz(p, b, B, c, eq)
      return
    }
    t.sel = -1
  }
  if ((a > 4 && a < 9) || (b > 4 && b < 9)) fin(p)
  if (a < 4 || b < 4) p.playSound("armor.equip_generic")
}

function doViewThing(v, flip) {
  var t = thingz[v.id]
  if (!t) return
  for (var q of w.getAllPlayers()) {
    if (t.v) v.setPropertyOverrideForEntity(q, "car:on", false)
    else if (flip) {
      try { v.clearPropertyOverridesForEntity(q) } catch (e) { }
    }
  }
}

function hatswap(p) {
  var eq = p.getComponent("minecraft:equippable")
  var t = thingz[p.id]
  var h = eq.getEquipment(mc.EquipmentSlot.Mainhand)
  eq.setEquipment(mc.EquipmentSlot.Mainhand, t.it[0])
  t.it[0] = h
  fin(p)
}

function clearit(p) {
  var t = thingz[p.id], n = 0
  if (!t || !t.ok) return 0
  for (var i = 0; i < 4; i++) if (t.it[i]) { n += t.it[i].amount; t.it[i] = undefined }
  fin(p)
  return n
}

function rnd2() {
  var a = Math.random() || 0.0001, b = Math.random()
  return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b)
}

function findGuy(n) {
  if (!n) return undefined
  return w.getPlayers({ name: n })[0]
}

function hideThing(p, a, b, c) {
  var h = thingz[p.id].m.h
  var arr = h[a] || []
  var was = arr.indexOf(b) > -1
  if (c && !was) arr.push(b)
  if (!c && was) arr.splice(arr.indexOf(b), 1)
  if (arr.length) h[a] = arr
  else delete h[a]
  if (c != was) {
    sm2(p, thingz[p.id].m)
    s.sendScriptEvent("car:hidden_changed", JSON.stringify({ player: p.name, id: p.id, modid: a, identifier: b, hidden: c }))
  }
}

s.beforeEvents.startup.subscribe(function (e) {
  var cr = e.customCommandRegistry
  cr.registerCommand({ name: "car:coshat", description: "Swap your held item with your cosmetic helmet", permissionLevel: mc.CommandPermissionLevel.Any, cheatsRequired: false }, function (o) {
    var p = o.sourceEntity
    if (!p || p.typeId != "minecraft:player") return { status: mc.CustomCommandStatus.Failure, message: "Only players can use this command." }
    if (CONFIGGET().nohat) return { status: mc.CustomCommandStatus.Failure, message: "The /coshat command is disabled on this world." }
    if (!thingz[p.id] || !thingz[p.id].ok) return { status: mc.CustomCommandStatus.Failure, message: "Your cosmetic armor is still loading. Try again in a moment." }
    s.run(function () { hatswap(p) })
    return { status: mc.CustomCommandStatus.Success }
  })
  cr.registerCommand({ name: "car:clearcosarmor", description: "Clear cosmetic armor slots", permissionLevel: mc.CommandPermissionLevel.GameDirectors, cheatsRequired: false, optionalParameters: [{ name: "targets", type: mc.CustomCommandParamType.PlayerSelector }] }, function (o, tg) {
    var guy = o.sourceEntity
    var arr2 = tg && tg.length ? tg : (guy && guy.typeId == "minecraft:player" ? [guy] : [])
    if (arr2.length == 0) return { status: mc.CustomCommandStatus.Failure, message: "No players matched." }
    s.run(function () {
      var n = 0
      for (var q of arr2) n += clearit(q)
      var msg = arr2.length == 1 ? { translate: "cos.command.clearcosarmor.success.single", with: [String(n), arr2[0].name] } : { translate: "cos.command.clearcosarmor.success.multiple", with: [String(n), String(arr2.length)] }
      if (guy && guy.typeId == "minecraft:player") guy.sendMessage(msg)
      else console.log("Removed " + n + " items in cosmetic armor inventory from " + arr2.length + " player(s)")
    })
    return { status: mc.CustomCommandStatus.Success }
  })
})

w.afterEvents.playerSpawn.subscribe(function (e) {
  var p = e.player
  if (!thingz[p.id]) loadStuffNow(p)
  var t = thingz[p.id]
  if (e.initialSpawn && !t.m.wl) {
    t.m.wl = true
    sm2(p, t.m)
    p.sendMessage({ translate: "car.msg.welcome" })
  }
  for (var v of w.getAllPlayers()) {
    var tv = thingz[v.id]
    if (tv && tv.v) v.setPropertyOverrideForEntity(p, "car:on", false)
  }
  doViewThing(p)
})

w.beforeEvents.playerLeave.subscribe(function (e) {
  var id = e.player.id
  s.run(function () {
    delete thingz[id]
    delete t4p[id]
  })
})

w.afterEvents.entityDie.subscribe(function (e) {
  var p = e.deadEntity
  if (p.typeId != "minecraft:player") return
  var t = thingz[p.id]
  if (!t || !t.ok) return
  if (w.gameRules.keepInventory || CONFIGGET().keep || p.hasTag("car:keep_cos")) return
  var any = false
  for (var i = 0; i < 4; i++) if (t.it[i]) any = true
  if (!any) return
  s.sendScriptEvent("car:death_drops", JSON.stringify(makeObj(p)))
  var d = p.dimension, l = p.location
  for (var i = 0; i < 4; i++) {
    var x = t.it[i]
    if (!x) continue
    var left = x.amount
    while (left > 0) {
      var n = Math.min(left, Math.floor(Math.random() * 21) + 10)
      var y2 = x.clone()
      y2.amount = n
      left = left - n
      var it = d.spawnItem(y2, { x: l.x + Math.random() * 0.75 + 0.125, y: l.y + Math.random() * 0.75, z: l.z + Math.random() * 0.75 + 0.125 })
      it.applyImpulse({ x: rnd2() * 0.05, y: rnd2() * 0.05 + 0.2, z: rnd2() * 0.05 })
    }
    t.it[i] = undefined
  }
  fin(p)
})

w.afterEvents.playerButtonInput.subscribe(function (e) {
  if (e.button != mc.InputButton.Sneak || e.newButtonState != mc.ButtonState.Pressed) return
  var p = e.player, t = thingz[p.id]
  if (!t) return
  if (p.getRotation().x > -60) return
  var now = s.currentTick
  if (t4p[p.id] != undefined && now - t4p[p.id] <= 10) {
    delete t4p[p.id]
    openCos(p)
  } else t4p[p.id] = now
})

s.afterEvents.scriptEventReceive.subscribe(function (e) {
  var id = e.id
  var src = e.sourceEntity && e.sourceEntity.typeId == "minecraft:player" ? e.sourceEntity : undefined
  if (id == "car:open") {
    var p = findGuy(e.message) || src
    if (p) openCos(p)
  } else if (id == "car:get") {
    var p = findGuy(e.message) || src
    if (p && thingz[p.id]) s.sendScriptEvent("car:stacks", JSON.stringify(makeObj(p)))
  } else if (id == "car:set_hidden") {
    var o = JSON.parse(e.message)
    var p = findGuy(o.player) || src
    if (p && thingz[p.id] && o.modid && o.identifier) hideThing(p, String(o.modid), String(o.identifier), !!o.hidden)
  } else if (id == "car:set_skin") {
    var o = JSON.parse(e.message)
    var p = findGuy(o.player) || src
    if (p && thingz[p.id] && o.slot >= 0 && o.slot < 4) {
      thingz[p.id].m.k[o.slot] = !!o.skin
      fin(p)
    }
  }
})

s.runInterval(function () {
  for (var p of w.getAllPlayers()) {
    if (!thingz[p.id]) loadStuffNow(p)
    else if (thingz[p.id].v) doViewThing(p)
  }
}, 100)
