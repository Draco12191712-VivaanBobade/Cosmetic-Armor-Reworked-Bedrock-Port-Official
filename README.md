# Cosmetic Armor Reworked, Now on Bedrock!

Cosmetic Armor Reworked: Bedrock Port (Official) brings [LainMI's](https://www.curseforge.com/members/lainmi/projects) Java Edition Mod, [Cosmetic Armor Reworked](https://www.curseforge.com/minecraft/mc-mods/cosmetic-armor-reworked), directly to Bedrock! Wear one set of armor for looks and another one for protection! Your real armor keeps all of its armor points, enchantments & durability, while everyone else sees the cosmetic set you picked. Just like on Java, a shirt button in your inventory opens the Cosmetic Armor screen, laid out the same way as the Java mod's! It is a full port made with LainMI's permission. _Vibrant Visuals_ isn't required, but cosmetic armor shines just like real armor with _VV_ on.

---

[![My Discord](https://media.forgecdn.net/attachments/description/null/description_ab7a9039-a6dd-4435-89c5-26be8ca00636.png)](https://discord.gg/jQhc6g9qxV)
[![Follow me on GitHub](https://media.forgecdn.net/attachments/description/null/description_b816e1d0-88bd-4378-b2f7-8f027747a0db.png)](https://github.com/Draco12191712-VivaanBobade)
[![Subscribe to my YouTube Channel](https://media.forgecdn.net/attachments/description/1640001/description_2ae28ee4-98f1-4513-8e12-9b6d114c5846.png)](https://www.youtube.com/@Draco12191)
[![Follow my CurseForge Profile](https://media.forgecdn.net/attachments/description/1640001/description_6a8c6706-ac72-4cb0-9923-40262708fd00.png)](https://www.curseforge.com/members/draco12191712/projects)
[![Contact me via Gmail](https://media.forgecdn.net/attachments/description/1640001/description_933e8ef5-2ad2-4684-a2f1-d0f38534afb2.png)](https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=vivaan.bob@gmail.com)

---

## Requirements

- **Latest version:** v1.0.0, the very first release!
- **Minecraft Bedrock 1.26.70.**
- **Beta APIs turned on in your world:** _Edit World → Experiments → Beta APIs_. Heads up: turning on any experiment disables achievements in that world.
- **Why Beta APIs?** Bedrock's stable add-on tools can't make a separate cosmetic armor screen yet, so this uses the beta one. That way the cosmetic slots don't take up your inventory. Mojang changes the Beta APIs with every Minecraft update, so after an update, grab the matching version of this add-on. Once the screen becomes stable, the Beta APIs requirement goes away.
- **Languages:** translated into the same 11 languages as the Java mod: English, Czech, German, Spanish, French, Japanese, Korean, Portuguese (Brazil), Russian, Turkish & Simplified Chinese. (A few command error messages and the pack settings screen are English only.)

## Quick start

1. **Turn on both packs & Beta APIs.** Add the behavior pack and the resource pack to your world, and turn on _Beta APIs_ in its _Experiments_.
2. **Open your inventory and click the shirt button** at the bottom-right of your player model. On touch screens (Pocket UI), it's in the _Armor_ tab. The first time you join a world, a chat message reminds you how.
3. **The Cosmetic Armor screen opens.** If your inventory stays open, just close it and the screen pops up.
4. **Put armor in the 4 cosmetic slots:** helmet, chestplate, leggings & boots.
5. **That's it!** Everyone now sees the cosmetic pieces, and your real armor still protects you.
6. **Close it** with the shirt button (it says "Normal" now) or Escape.

## Your inventory

The add-on adds two things to the normal inventory, in the same spots as on Java:

| Part                  | Where                                             | What it does                                                           |
| --------------------- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| Shirt button          | Bottom-right of the player model                  | Opens the Cosmetic Armor screen. Hover it and it says "CosmeticArmor". |
| Hide cosmetics toggle | The tiny square at the bottom of the player model | Hides everyone's cosmetics, but only on your screen.                   |

The add-on keeps the **last slot of your inventory** for itself (it's what makes the shirt button work), so your inventory shows 35 slots instead of 36. If something was in that slot, it gets moved to a free slot (or dropped at your feet if your inventory is full).

On touch screens with the Pocket UI, the shirt button & the hide toggle are in the _Armor_ tab, next to your player model.

## Controls

| Action                         | Keyboard & mouse                         | Touch                                 | Controller                                |
| ------------------------------ | ---------------------------------------- | ------------------------------------- | ----------------------------------------- |
| Open the Cosmetic Armor screen | Click the shirt button in your inventory | Tap the shirt button in the Armor tab | Select the shirt button in your inventory |
| Move items                     | Same as any chest                        | Same as any chest                     | Same as any chest                         |
| Flip a toggle                  | Click it                                 | Tap it                                | Select it                                 |
| See an item's name             | Hover over it                            | –                                     | Move onto it                              |
| Close the screen               | Escape or the shirt button               | The X at the top                      | Back or the shirt button                  |

## The Cosmetic Armor screen

It's laid out like the Java mod's screen. Here's what everything does:

| Part                  | Where                                                        | What it does                                                                          |
| --------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Real armor slots      | The column on the left                                       | Your actual armor. This is what protects you.                                         |
| Player model          | Next to the armor                                            | Shows you, cosmetics and all.                                                         |
| Offhand               | Right of the player model                                    | Your offhand slot.                                                                    |
| Cosmetic slots        | The row of 4 on the right                                    | Helmet, chestplate, leggings & boots, from left to right. This is what everyone sees. |
| Show skin toggles     | The tiny square on the top-left corner of each cosmetic slot | Hides that armor piece completely. All black is off, a white dot is on.               |
| Hide cosmetics toggle | The tiny square at the bottom of the player model            | Hides everyone's cosmetics, but only on your screen.                                  |
| Shirt button          | Bottom-right of the player model                             | Closes the screen. Hover it and it says "Normal", just like on Java.                  |
| Inventory & hotbar    | The bottom                                                   | Your normal inventory.                                                                |

On touch screens with the Pocket UI, your inventory is on the left and the cosmetic slots are in a column on the right, each with its own show skin toggle.

## Moving items

- **Works like a chest:** pick items up and put them down the same way you would in any chest.
- **One per slot:** cosmetic slots hold one item each. Put a stack of carved pumpkins on one and one goes in, the rest go back into your inventory.
- **Swapping:** put a piece on a cosmetic slot that already has something and the two swap.
- **What fits where:** only things you can wear go in cosmetic slots. Helmets, heads & carved pumpkins go on top, chestplates & elytra in the chest slot, then leggings, then boots. Anything else goes straight back to your inventory.
- **Shift-click:** shift-clicking a cosmetic piece sends it back to your inventory. To put a piece in, move it onto the slot you want.
- **Empty slots** show a faded armor outline, like Java's empty armor slots. You can't pick those up.
- **Curse of Binding** keeps worn armor on in Survival, like vanilla. Cosmetic slots aren't locked though, so a cursed cosmetic piece comes right off.
- **Saved with your world:** your cosmetic items are still there when you leave and come back.

## What shows up

| Slot       | Looks shown on Bedrock                                                                                                                                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Helmet     | Leather (with your dye color! :) ), chainmail, iron, gold, diamond, netherite, copper, turtle shell, carved pumpkin, skeleton skull, wither skeleton skull, zombie head, creeper head, piglin head, dragon head, player head |
| Chestplate | Leather, chainmail, iron, gold, diamond, netherite, copper, elytra                                                                                                                                                           |
| Leggings   | Leather, chainmail, iron, gold, diamond, netherite, copper                                                                                                                                                                   |
| Boots      | Leather, chainmail, iron, gold, diamond, netherite, copper                                                                                                                                                                   |

Enchanted cosmetic pieces keep their glint too. Armor from other add-ons can go in a cosmetic slot, but Bedrock can't draw it there, so that slot shows your skin instead.

## Show skin & hiding cosmetics

- **Show skin** (one per cosmetic slot): hides that piece completely, the cosmetic AND the real armor. Great for showing off your skin with just a helmet on, for example.
- **Hide cosmetics** (the toggle at the bottom of the player model, in your inventory or on the Cosmetic Armor screen): turns off cosmetics for everyone, you included, but only on your screen, so nobody else's view changes. Perfect for PvP, when you want to see what armor people are actually wearing. It stays on until you turn it off, even if you leave and rejoin.

## Dying

Cosmetic items drop where you die, just like the rest of your stuff, unless `keepInventory` is on, the _Keep cosmetic armor through death_ world setting is on, or the player has the `car:keep_cos` tag. Pieces with Curse of Vanishing just disappear.

## Settings

### World settings

You can change them in _Settings → Behavior Packs → Cosmetic Armor Reworked → gear icon_. These are the same two options as the Java mod's config.

| Setting                           | Default |
| --------------------------------- | ------- |
| Keep cosmetic armor through death | Off     |
| Disable the /coshat command       | Off     |

Minecraft can't translate option names on that pack settings screen yet, so it shows the English names.

## Commands

| Command                    | Who                        | What it does                                                                                                                                                                                                                             |
| -------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/coshat`                  | Everyone, no cheats needed | Swaps the item in your hand with your cosmetic helmet slot. Heads, pumpkins & helmets show up on your head. Anything else can sit there too, but Bedrock can't draw it, so it shows your skin. Can be turned off with the world setting. |
| `/clearcosarmor [targets]` | Operators                  | Empties the cosmetic slots of you or the players you pick.                                                                                                                                                                               |

Both also work with the `car:` prefix, like `/car:coshat`.

## _Vibrant Visuals_

Cosmetic armor is drawn with Minecraft's own armor textures, and those already have MERS maps. So with _Vibrant Visuals_ on, your cosmetic diamond chestplate shines exactly like a real one!

## For add-on developers

Other packs can talk to Cosmetic Armor with script events (`/scriptevent` or `system.sendScriptEvent`). It's the Bedrock version of the Java mod's API:

| Event                | Direction | What it does                                                                                                                                    |
| -------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `car:get`            | In        | Asks for a player's cosmetic items. Message: a player name, or leave it empty for the player who ran it. The answer comes back as `car:stacks`. |
| `car:set_hidden`     | In        | JSON {player, modid, identifier, hidden}: the hidden-flags API from the Java mod.                                                               |
| `car:set_skin`       | In        | JSON {player, slot (0–3), skin}: turns a slot's Show skin on or off.                                                                            |
| `car:changed`        | Out       | Sent whenever someone's cosmetic look changes.                                                                                                  |
| `car:stacks`         | Out       | The answer to `car:get`.                                                                                                                        |
| `car:hidden_changed` | Out       | Sent when a hidden flag changes.                                                                                                                |
| `car:death_drops`    | Out       | Sent when cosmetic items drop on death.                                                                                                         |

Tag a player with `car:keep_cos` and their cosmetic items won't drop when they die.

## Troubleshooting

- **Seeing stuff from an older version:** Minecraft is running the old copy. Delete both Cosmetic Armor Reworked packs in _Settings → Storage_ and import the new file. To check which version you have, select the pack in the world's _Behavior Packs_ screen and press _Read More_: it should end with **v1.0.0**.
- **The add-on does nothing at all:** make sure both packs are active in the world, _Beta APIs_ is on in its _Experiments_, and Minecraft is 1.26.70.
- **It stopped working after a Minecraft update:** the Beta APIs change with every update, so grab the newest version of the add-on.
- **Clicking the shirt doesn't open anything:** close your inventory, and the Cosmetic Armor screen opens right after. If it still doesn't, check that _Beta APIs_ is on.
- **There's no shirt button, or the last inventory slot is still there:** another pack is changing the inventory screen (UI packs and other inventory add-ons do this). Move Cosmetic Armor Reworked's resource pack above it.
- **The last slot of my inventory is gone:** that's on purpose, the add-on uses it to make the shirt button work.
- **Real armor peeks through the cosmetic:** copper armor, armor from other add-ons, and worn heads & pumpkins can't be hidden, so the cosmetic piece is drawn on top of them. See-through looks like chainmail show them through the gaps.
- **Reporting a bug:** turn on _Settings → Creator → Content Log GUI_ and send me any red lines, it helps a lot.

## Differences from Java Mod

There are some differences from the original mod, mostly because of what Bedrock lets add-ons do (for now).

Bedrock doesn't let add-ons add slots to the vanilla inventory, so the cosmetic slots live on their own screen, opened with the shirt button just like on Java. To make that button work, the add-on uses the last slot of your inventory, and the screen needs _Beta APIs_ for now. The Cosmetic Armor screen has no 2×2 crafting grid or recipe book, so craft in your normal inventory. The hide cosmetics toggle remembers its setting when you rejoin (on Java it resets).

Armor trims don't show on cosmetic pieces (Bedrock doesn't let add-ons read trims, I checked). Copper armor, add-on armor and worn heads can't be hidden under a cosmetic. Add-on armor in a cosmetic slot shows your skin, and player heads always look like Steve.

## Credits, Links, & Licensing

The original mod, its code logic, GUI texture, and translations are by **LainMI (zlainsama)**. The Java mod also credits dmillerw (original author), azanor (some code learned from Baubles), izuminya (the button icon, which is in this port too), and Deph0 & sblectric.

Bedrock port by [**Draco12191712**](https://www.curseforge.com/members/draco12191712/projects). It is licensed under the **Minecraft Mod Public License 1.0.1**, the same as the original. Source code: [GitHub](https://github.com/Draco12191712-VivaanBobade/Cosmetic-Armor-Reworked-Bedrock-Port-Official). Please report bugs in the port there, not to the original mod.

[GitHub Source Code](https://github.com/Draco12191712-VivaanBobade/Cosmetic-Armor-Reworked-Bedrock-Port-Official)

[Discord Server](https://discord.com/invite/jQhc6g9qxV)

[YouTube Channel](https://www.youtube.com/@Draco12191)

[CurseForge Account](https://www.curseforge.com/members/draco12191712/projects)

The original author authorized this port.
