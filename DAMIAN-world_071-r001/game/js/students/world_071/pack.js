// BEGINNER PROJECT: DAMIAN | r001 | engine 2.14.0
// Teacher-supplied starter code; not evidence that the student wrote this code.
// Play first, describe the controls and goal, then prompt and log one asset.
// Keep IDs fixed. Teacher helps with one small explained change at a time.
// manifest = identity; home = room; dialogue = guide; level = game rules.
// STUDENT CONTENT: this one file is your whole world. Nothing outside this folder is yours to edit.
//
// Your teacher already assigned this folder and IDs. Read these sections:
//   manifest — who you are and where your house sits on the class map
//   home     — the inside of your house
//   dialogue — what your NPC says
//   level    — your platformer
//
// Press F3 in the game to see errors and warnings for your pack.
// manifest.json in this folder is a readable copy. Changing JSON alone does nothing.
registerStudentPack({
  // Version 1 also works in the shared Overworld. Keep this when exporting/importing.
  schemaVersion: 1,
  manifest: {
    id: "world_071",
    name: "DAMIAN — Starter Project",
    author: "Teacher starter for DAMIAN",
    description: "Reference student home for the class multiverse.",
    iconColor: "purple",
    position: {"x":1024,"y":384},
    width: 32,
    height: 32,
    locked: false,
    platformerLevelId: "world_071_platformer",
    rewardId: "key_world_071"
  },

  home: {
    tileSize: 32,
    width: 20,
    height: 12,
    spawnTile: { x: 5, y: 8 },
    interactables: [
      {
        type: "npc",
        id: "world_071_npc",
        name: "Guide",
        dialogueKey: "world_071NpcIntro",
        tileX: 4,
        tileY: 2,
        width: 32,
        height: 32
      },
      {
        type: "portal",
        id: "world_071_portal",
        name: "Platformer Portal",
        platformerLevelId: "world_071_platformer",
        tileX: 14,
        tileY: 4,
        width: 48,
        height: 48
      },
      {
        type: "savePoint",
        id: "world_071_save",
        name: "Save Point",
        tileX: 12,
        tileY: 8,
        width: 32,
        height: 32
      },
      {
        type: "submitPoint",
        id: "world_071_submit",
        name: "Submit Work",
        tileX: 16,
        tileY: 8,
        width: 32,
        height: 32
      },
      {
        type: "exit",
        id: "home_exit",
        name: "Exit",
        tileX: 4,
        tileY: 9,
        width: 64,
        height: 32
      }
    ]
  },

  // Your NPC's dialogueKey above must match a key in here.
  dialogue: {
    world_071NpcIntro: {
      speaker: "Guide",
      lines: [
        "Welcome to the world_071 home.",
        "Each student will build a space like this.",
        "Press E on the purple portal to play the world_071 platformer.",
        "Collect the key, jump over the red hazard, and pass the lab door.",
        "R restarts the attempt. A hazard resets your key; Esc returns home."
      ]
    }
  },

  // Your platformer. Everyone starts with mode "platformer".
  level: {
    id: "world_071_platformer",
    mode: "platformer",
    name: "Sample Studio Level",
    width: 960,
    height: 640,
    spawn: { x: 80, y: 400 },
    // A requirement names an OBJECTIVE below, not an item. No requirements = open.
    goal: { x: 820, y: 480, width: 40, height: 80, requires: ["find_key"] },
    // Touch the item to collect it. x/y are its top-left corner in pixels.
    collectibles: [
      { id: "lab_key", label: "Key", x: 250, y: 530, width: 24, height: 24 }
    ],
    // Every item ID in collect must be picked up during this attempt.
    objectives: [
      { id: "find_key", label: "Find the lab key", collect: ["lab_key"] }
    ],
    // Closed doors behave like walls. They open automatically; the key is not spent.
    doors: [
      { id: "lab_door", label: "Lab door", x: 760, y: 440, width: 24, height: 120, requires: ["find_key"] }
    ],
    solids: [
      { x: 0, y: 560, width: 960, height: 80 },
      { x: 200, y: 480, width: 120, height: 24 },
      { x: 400, y: 420, width: 100, height: 24 },
      { x: 600, y: 360, width: 120, height: 24 },
      { x: 300, y: 300, width: 80, height: 24 }
    ],
    hazards: [
      { x: 500, y: 536, width: 64, height: 24 }
    ]
  }
});
