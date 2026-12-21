import * as mc from "@minecraft/server"

var w = mc.world
var s = mc.system
var TS = 35
var PH = ["car:ph_0", "car:ph_1", "car:ph_2", "car:ph_3"]
var TOK = "car:tok", TG = "car:tg", LK = "car:locker"
var VN = 10, VT = "cos.gui.buttoncos"
var propnames = ["car:h", "car:c", "car:l", "car:f"]
var names = ['helmet', 'chestplate', 'leggings', 'boots']
var thingz = {}
var dirt = new Set()
var vdirt = new Set()
var spq = []
var qd = false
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

function CONFIGGET() {
  var a = { keep: false, nohat: false }
  var b = w.getPackSettings()
  if (b["car:keep"] != undefined) a.keep = !!b["car:keep"]
  if (b["car:nohat"] != undefined) a.nohat = !!b["car:nohat"];
  return a
}

function gm2(p) {
  var x = p.getDynamicProperty("car:m")
  var m = { k: [false, false, false, false], h: {}, w2: false, w3: false, v: false, hat: "" }
  if (x == undefined) return m
  try {
    var o = JSON.parse(x)
    for (var kk in o) m[kk] = o[kk]
  } catch (e) { }
  return m
}
function sm2(p, m) { try { p.setDynamicProperty("car:m", JSON.stringify(m)) } catch (e) { } }

function isCar(x) { return !!x && x.typeId.indexOf("car:") == 0 }
function mkPh(i) { return new mc.ItemStack(PH[i], 1) }
function amt(t) { return t.m.v ? 3 : 2 }
function mkTok(t) { var x = new mc.ItemStack(TOK, amt(t)); x.keepOnDeath = true; return x }
function mkTg(n) { return new mc.ItemStack(TG, n) }
function inv(p) { var q = p.getComponent("minecraft:inventory"); return q ? q.container : undefined }
function curz(p) { return p.getComponent("minecraft:cursor_inventory") }
function vanish(x) {
  var e = x.getComponent("minecraft:enchantable")
  return !!e && e.getEnchantments().some(function (q) { return q.type.id.indexOf("vanishing") > -1 })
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

function out(p, c, x) {
  for (var j = 0; c && j < TS && x; j++) {
    var y = c.getItem(j)
    if (y && y.isStackableWith(x) && y.amount < y.maxAmount) {
      var n = Math.min(x.amount, y.maxAmount - y.amount)
      y.amount = y.amount + n
      c.setItem(j, y)
      if (x.amount - n <= 0) x = undefined
      else x.amount = x.amount - n
    }
  }
  for (var j2 = 0; c && j2 < TS && x; j2++) {
    if (!c.getItem(j2)) {
      c.setItem(j2, x)
      x = undefined
    }
  }
  if (x) p.dimension.spawnItem(x, p.location)
}

function fix(p) {
  var t = thingz[p.id]
  if (!t || !t.ld) return
  var c = inv(p)
  if (!c || c.size < 36) return
  var kk = []
  var x = c.getItem(TS)
  if (!x || x.typeId != TOK) {
    if (x && !isCar(x)) kk.push(x)
    c.setItem(TS, mkTok(t))
  } else if (x.amount != amt(t) || !x.keepOnDeath) c.setItem(TS, mkTok(t))
  for (var j = 0; j < TS; j++) {
    if (isCar(c.getItem(j))) c.setItem(j, undefined)
  }
  var cu = curz(p)
  if (cu && isCar(cu.item)) cu.clear()
  for (var q of kk) out(p, c, q)
}

function vfix(p) {
  var t = thingz[p.id]
  if (!t || !t.ld || !t.vc) return
  var c = t.vc, kk = []
  for (var i = 0; i < 4; i++) {
    var y = c.getItem(i)
    if (!y) {
      c.setItem(i, mkPh(i))
      continue
    }
    if (isCar(y)) {
      if (y.typeId != PH[i]) c.setItem(i, mkPh(i))
      continue
    }
    var hh = i == 0 && t.m.hat && t.m.hat == y.typeId
    if (!hh && !canGo(y, i)) {
      kk.push(y)
      c.setItem(i, mkPh(i))
      t.sv = true
      continue
    }
    if (!hh && y.amount > 1) {
      var r = y.clone()
      r.amount = y.amount - 1
      y.amount = 1
      c.setItem(i, y)
      kk.push(r)
      t.sv = true
    }
  }
  for (var j = 4; j < 9; j++) {
    var want = (j < 8 ? t.m.k[j - 4] : t.m.v) ? 3 : 2
    var z = c.getItem(j)
    if (!z || z.typeId != TG || z.amount != want) c.setItem(j, mkTg(want))
  }
  var f = c.getItem(9)
  if (!f || f.typeId != TG || f.amount != 1) c.setItem(9, mkTg(1))
  var cu = curz(p)
  if (cu && isCar(cu.item)) cu.clear()
  var ic = inv(p)
  for (var q of kk) out(p, ic, q)
  var hz = c.getItem(0)
  if (t.m.hat && (!hz || hz.typeId != t.m.hat)) {
    t.m.hat = ""
    sm2(p, t.m)
  }
  props(p)
}

function props(p) {
  var t = thingz[p.id], sig = "", vv = []
  if (!t || !t.ld || !t.vc) return
  for (var i = 0; i < 4; i++) {
    var x = t.vc.getItem(i), v = 0, col = 10511680, gl = false
    if (t.m.k[i]) v = 1
    else if (x && !isCar(x)) {
      v = lookTable_final[i][x.typeId.replace("minecraft:", "")] || 1
      var dy = x.getComponent("minecraft:dyeable")
      if (dy) {
        var cc = dy.color || dy.defaultColor
        if (cc) col = Math.round(cc.red * 255) * 65536 + Math.round(cc.green * 255) * 256 + Math.round(cc.blue * 255)
      }
      var en = x.getComponent("minecraft:enchantable")
      if (en && en.getEnchantments().length > 0) gl = true
    }
    vv.push([v, col, gl])
    sig += v + "," + col + "," + gl + ";"
  }
  if (sig == t.sig) return
  t.sig = sig
  for (var i3 = 0; i3 < 4; i3++) {
    p.setProperty(propnames[i3], vv[i3][0])
    p.setProperty(propnames[i3] + "c", vv[i3][1])
    p.setProperty(propnames[i3] + "g", vv[i3][2])
  }
  s.sendScriptEvent("car:changed", JSON.stringify(makeObj(p)))
}

function makeObj(p) {
  var t = thingz[p.id]
  var o = { player: p.name, id: p.id, slots: [], hidden: t.m.h }
  for (var i = 0; i < 4; i++) {
    var x = t.vc && t.ld ? t.vc.getItem(i) : undefined
    if (isCar(x)) x = undefined
    o.slots.push({ slot: names[i], item: x ? x.typeId : "", amount: x ? x.amount : 0, name: x && x.nameTag ? x.nameTag : "", skin: !!t.m.k[i] })
  }
  return o
}

function sid(t, k) { return "car:c" + String(t.id).replace(/[^0-9a-zA-Z]/g, "_") + k }
function slp(t) { var x = w.getDynamicProperty("car:sl" + t.id); return typeof x == "string" ? x : "" }
function spot(d, x0, z0) {
  var y0 = d.heightRange.max - 2
  for (var k = 0; k < 16; k++) {
    var l = { x: Math.floor(x0), y: y0 - k, z: Math.floor(z0) }
    var es = [1]
    try { es = d.getEntities({ location: { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }, maxDistance: 1.5 }) } catch (e) { }
    if (!es.length) return l
  }
  return undefined
}
function wipe(e) {
  try {
    var c = e.getComponent("minecraft:inventory").container
    for (var j = 0; j < c.size; j++) c.setItem(j, undefined)
  } catch (er) { }
  try { e.remove() } catch (er2) { }
}

function save(t) {
  if (!t || !t.ld || !t.vc || !t.d || t.busy) return
  var it = [], any = false
  for (var i = 0; i < 4; i++) {
    var x = t.vc.getItem(i)
    if (x && !isCar(x)) any = true
    else x = undefined
    it.push(x)
  }
  var sm = w.structureManager, old = slp(t)
  if (!any) {
    try { sm.delete(sid(t, "a")) } catch (e) { }
    try { sm.delete(sid(t, "b")) } catch (e) { }
    w.setDynamicProperty("car:sl" + t.id, undefined)
    t.sv = false
    return
  }
  var nw = old == "a" ? "b" : "a"
  var d = t.d, l = spot(d, t.lx, t.lz)
  if (!l) return
  var e
  try {
    e = d.spawnEntity(LK, { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 })
    var c = e.getComponent("minecraft:inventory").container
    for (var j = 0; j < 4; j++) c.setItem(j, it[j])
  } catch (er) {
    console.warn("[Cosmetic Armor Reworked] couldn't save cosmetic armor: " + er)
    if (e) wipe(e)
    return
  }
  t.sv = false
  t.busy = true
  s.runTimeout(function () {
    t.busy = false
    try {
      try { sm.delete(sid(t, nw)) } catch (e2) { }
      sm.createFromWorld(sid(t, nw), d, l, l, { includeBlocks: false, includeEntities: true, saveMode: mc.StructureSaveMode.World })
      w.setDynamicProperty("car:sl" + t.id, nw)
    } catch (er2) {
      console.warn("[Cosmetic Armor Reworked] couldn't save cosmetic armor: " + er2)
      t.sv = true
    }
    wipe(e)
  }, 1)
}

function load(p, n, alt) {
  var t = thingz[p.id]
  if (!t || t.ld) return
  n = n || 0
  var sm = w.structureManager, k = slp(t)
  if (alt) k = k == "a" ? "b" : (k == "b" ? "a" : "")
  var st = k ? sm.get(sid(t, k)) : undefined
  if (!st) {
    if (alt) console.warn("[Cosmetic Armor Reworked] couldn't find the saved cosmetic armor for " + p.name)
    done(p)
    return
  }
  var d = p.dimension, l = spot(d, p.location.x, p.location.z)
  if (!l) {
    if (n < 40) s.runTimeout(function () { if (p.isValid) load(p, n + 1, alt) }, 5)
    return
  }
  try {
    sm.place(st, d, l, { includeBlocks: false, includeEntities: true })
  } catch (er) {
    console.warn("[Cosmetic Armor Reworked] couldn't load cosmetic armor: " + er)
    if (n < 40) s.runTimeout(function () { if (p.isValid) load(p, n + 1, alt) }, 20)
    return
  }
  grab(p, d, l, 0, alt)
}

function grab(p, d, l, n, alt) {
  var t = thingz[p.id]
  if (!t || t.ld) return
  var es = []
  try { es = d.getEntities({ type: LK, location: { x: l.x + 0.5, y: l.y + 0.5, z: l.z + 0.5 }, maxDistance: 1.5 }) } catch (e) { }
  var c = es.length ? es[0].getComponent("minecraft:inventory").container : undefined
  var got = []
  for (var i = 0; c && i < 4; i++) got.push(c.getItem(i))
  if (!got.some(function (q) { return !!q })) {
    if (n < 10) {
      s.runTimeout(function () { if (p.isValid) grab(p, d, l, n + 1, alt) }, 1)
      return
    }
    for (var q0 of es) wipe(q0)
    if (!alt) load(p, 0, true)
    else {
      console.warn("[Cosmetic Armor Reworked] couldn't find the saved cosmetic armor for " + p.name)
      done(p)
    }
    return
  }
  for (var i2 = 0; i2 < 4; i2++) if (got[i2]) t.vc.setItem(i2, got[i2])
  for (var q of es) wipe(q)
  if (alt) t.sv = true
  done(p)
}

function bye(t, n) {
  if (t.busy && n < 10) {
    s.runTimeout(function () { bye(t, n + 1) }, 2)
    return
  }
  if (t.sv) save(t)
}

function done(p) {
  var t = thingz[p.id]
  if (!t || t.ld) return
  t.ld = true
  if (!t.m.w3) {
    var c = inv(p)
    if (t.m.w2 && c) {
      for (var i = 0; i < 4; i++) {
        var y = c.getItem(32 + i)
        if (!y || isCar(y)) continue
        c.setItem(32 + i, undefined)
        var cur = t.vc ? t.vc.getItem(i) : y
        if (!cur || isCar(cur)) t.vc.setItem(i, y)
        else out(p, c, y)
      }
      var o = c.getItem(31)
      if (o && o.typeId == TOK) c.setItem(31, undefined)
      t.sv = true
    }
    t.m.w3 = true
    sm2(p, t.m)
    p.sendMessage({ translate: "car.msg.welcome" })
  }
  vfix(p)
  fix(p)
  dirt.add(p.id)
  vdirt.add(p.id)
  qq()
}

function setup(p) {
  var t = thingz[p.id] = { id: p.id, m: gm2(p), sig: "", ld: false, sv: false, op: 0, d: p.dimension, lx: p.location.x, lz: p.location.z }
  try {
    t.vc = w.virtualContainerManager.create({ size: VN, title: VT })
  } catch (e) {
    console.warn("[Cosmetic Armor Reworked] couldn't make the cosmetic armor screen: " + e)
  }
  load(p)
}

function wantOpen(p) {
  var t = thingz[p.id]
  if (!t || !t.vc) return
  t.op = s.currentTick + 200
  t.ot = s.currentTick
  tryOpen(p)
}

function tryOpen(p) {
  var t = thingz[p.id]
  if (!t || !t.op || !p.isValid) return
  if (s.currentTick > t.op) {
    t.op = 0
    return
  }
  if (!t.ld) {
    s.runTimeout(function () { tryOpen(p) }, 2)
    return
  }
  try {
    vfix(p)
    t.vc.open(p)
    t.op = 0
  } catch (e) {
    var r = e ? e.reason : ""
    if (r == "ContainerScreenOpen" || r == "PreviousScreenClosing" || r == "PlayerNotReady") s.runTimeout(function () { tryOpen(p) }, 1)
    else t.op = 0
  }
}

function qq() {
  if (qd) return
  qd = true
  s.run(pass)
}

function pass() {
  qd = false
  var pz = {}
  for (var p of w.getAllPlayers()) {
    pz[p.id] = p
    var tp = thingz[p.id]
    if (tp) {
      tp.d = p.dimension
      tp.lx = p.location.x
      tp.lz = p.location.z
    }
  }
  var sq = spq
  spq = []
  for (var e of sq) {
    if (!e.isValid) continue
    var ic = e.getComponent("minecraft:item")
    if (!ic) continue
    var st = ic.itemStack
    if (!isCar(st)) continue
    var pls = e.dimension.getPlayers({ location: e.location, maxDistance: 6 })
    var pl = pls.find(function (q) {
      var tq = thingz[q.id], cq = inv(q), z = cq ? cq.getItem(TS) : undefined
      return tq && tq.ld && (!z || z.typeId != TOK || z.amount != amt(tq))
    }) || e.dimension.getPlayers({ location: e.location, maxDistance: 6, closest: 1 })[0]
    e.remove()
    if (!pl || !thingz[pl.id] || st.typeId != TOK) continue
    var tt = thingz[pl.id]
    if (st.amount >= 2) wantOpen(pl)
    else {
      tt.m.v = !tt.m.v
      sm2(pl, tt.m)
      doViewThing(pl, true)
      vdirt.add(pl.id)
    }
    dirt.add(pl.id)
  }
  var dd = Array.from(dirt)
  dirt.clear()
  for (var id of dd) if (pz[id] && thingz[id]) fix(pz[id])
  var vd = Array.from(vdirt)
  vdirt.clear()
  for (var id2 of vd) if (pz[id2] && thingz[id2]) vfix(pz[id2])
  for (var id3 in thingz) {
    var t3 = thingz[id3]
    if (!t3.sv || !pz[id3] || s.currentTick < (t3.nx || 0)) continue
    save(t3)
    if (t3.sv) t3.nx = s.currentTick + 40
  }
}

function doViewThing(v, flip) {
  var t = thingz[v.id]
  if (!t) return
  for (var q of w.getAllPlayers()) {
    if (t.m.v) v.setPropertyOverrideForEntity(q, "car:on", false)
    else if (flip) {
      try { v.clearPropertyOverridesForEntity(q) } catch (e) { }
    }
  }
}

function hatswap(p) {
  var t = thingz[p.id], c = inv(p)
  if (!t || !c || !t.ld || !t.vc) return
  var sl = p.selectedSlotIndex
  var h = c.getItem(sl), hat = t.vc.getItem(0)
  if (isCar(hat)) hat = undefined
  if (isCar(h) || (!h && !hat)) return
  t.vc.setItem(0, h ? h : mkPh(0))
  c.setItem(sl, hat)
  t.m.hat = h ? h.typeId : ""
  sm2(p, t.m)
  t.sv = true
  dirt.add(p.id)
  vdirt.add(p.id)
  qq()
}

function clearit(p) {
  var t = thingz[p.id], n = 0
  if (!t || !t.ld || !t.vc) return 0
  for (var i = 0; i < 4; i++) {
    var x = t.vc.getItem(i)
    if (x && !isCar(x)) {
      n += x.amount
      t.vc.setItem(i, mkPh(i))
    }
  }
  t.m.hat = ""
  sm2(p, t.m)
  t.sv = true
  vdirt.add(p.id)
  qq()
  return n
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
  cr.registerCommand({ name: "car:coshat", description: "Swap your held item with your cosmetic helmet!", permissionLevel: mc.CommandPermissionLevel.Any, cheatsRequired: false }, function (o) {
    var p = o.sourceEntity
    if (!p || p.typeId != "minecraft:player") return { status: mc.CustomCommandStatus.Failure, message: "Only players can use this command." }
    if (CONFIGGET().nohat) return { status: mc.CustomCommandStatus.Failure, message: "The /coshat command is disabled on this world." }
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
  if (!thingz[p.id]) setup(p)
  for (var v of w.getAllPlayers()) {
    var tv = thingz[v.id]
    if (tv && tv.m.v) v.setPropertyOverrideForEntity(p, "car:on", false)
  }
  doViewThing(p)
  dirt.add(p.id)
  vdirt.add(p.id)
  qq()
})

w.beforeEvents.playerLeave.subscribe(function (e) {
  var id = e.player.id
  s.run(function () {
    var t = thingz[id]
    delete thingz[id]
    if (t) bye(t, 0)
  })
})

w.afterEvents.playerInventoryItemChange.subscribe(function (e) {
  dirt.add(e.player.id)
  qq()
})

w.afterEvents.playerCursorItemGrab.subscribe(function (e) {
  if (!isCar(e.item)) return
  var cu = curz(e.player)
  if (cu) cu.clear()
  dirt.add(e.player.id)
  vdirt.add(e.player.id)
  qq()
})

w.afterEvents.virtualContainerItemChange.subscribe(function (e) {
  var p = e.player, t = p ? thingz[p.id] : undefined
  if (!t || !t.vc || e.container.title != VT) return
  var sl = e.slot
  if (sl < 4) t.sv = true
  else if (sl < 9) {
    var b = e.beforeItemStack, a = e.itemStack
    var ba = b && b.typeId == TG ? b.amount : 0, aa = a && a.typeId == TG ? a.amount : 0
    if (aa < ba) {
      if (sl < 8) t.m.k[sl - 4] = !t.m.k[sl - 4]
      else {
        t.m.v = !t.m.v
        doViewThing(p, true)
      }
      sm2(p, t.m)
      dirt.add(p.id)
    }
  }
  vdirt.add(p.id)
  qq()
})

w.afterEvents.virtualContainerClose.subscribe(function (e) {
  if (e.container.title != VT) return
  var p = e.player
  try { if (!p.isValid) return } catch (er) { return }
  var t = thingz[p.id]
  if (!t) return
  if (e.reason == "UserBusy" && t.ot && s.currentTick - t.ot < 100) {
    t.op = s.currentTick + 60
    s.runTimeout(function () { tryOpen(p) }, 2)
  }
  dirt.add(p.id)
  vdirt.add(p.id)
  qq()
})

w.afterEvents.entitySpawn.subscribe(function (e) {
  if (e.entity.typeId != "minecraft:item") return
  spq.push(e.entity)
  qq()
})

w.afterEvents.entityDie.subscribe(function (e) {
  var p = e.deadEntity
  if (p.typeId != "minecraft:player") return
  var t = thingz[p.id]
  if (!t || !t.ld || !t.vc) return
  if (w.gameRules.keepInventory || CONFIGGET().keep || p.hasTag("car:keep_cos")) return
  var o = { player: p.name, id: p.id, slots: [] }, any = false
  for (var i = 0; i < 4; i++) {
    var x = t.vc.getItem(i)
    if (isCar(x)) x = undefined
    o.slots.push({ slot: names[i], item: x ? x.typeId : "", amount: x ? x.amount : 0, name: x && x.nameTag ? x.nameTag : "" })
    if (!x) continue
    any = true
    if (!vanish(x)) {
      try { p.dimension.spawnItem(x, p.location) } catch (er) { }
    }
    t.vc.setItem(i, mkPh(i))
  }
  if (!any) return
  t.sv = true
  vdirt.add(p.id)
  qq()
  s.sendScriptEvent("car:death_drops", JSON.stringify(o))
})

s.afterEvents.scriptEventReceive.subscribe(function (e) {
  var id = e.id
  var src = e.sourceEntity && e.sourceEntity.typeId == "minecraft:player" ? e.sourceEntity : undefined
  if (id == "car:get") {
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
      sm2(p, thingz[p.id].m)
      vdirt.add(p.id)
      qq()
    }
  }
})

s.runInterval(function () {
  for (var p of w.getAllPlayers()) {
    if (!thingz[p.id]) setup(p)
    else dirt.add(p.id)
  }
  qq()
}, 10)

s.runInterval(function () {
  for (var p of w.getAllPlayers()) {
    if (thingz[p.id] && thingz[p.id].m.v) doViewThing(p)
  }
}, 100)
