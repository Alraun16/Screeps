var harvestFunctions = require('harvestFunctions');
var buildFunctions = require('buildFunctions');

var base = Game.spawns.Amon;


// ════════════════════════════════════════════════════════════════════
// Flags
// ════════════════════════════════════════════════════════════════════

var Energy_Main = Game.flags.Energy_Main;
var Energy_Extra = Game.flags.Energy_Extra;
var BuildTask = Game.flags.BuildTask;
var CarryTask = Game.flags.CarryTask;


// ════════════════════════════════════════════════════════════════════
// Simple logic spawning
// ════════════════════════════════════════════════════════════════════

base.spawnCreep([WORK, CARRY, CARRY, MOVE], "Creep_4", {memory: {task: 'afk', role: 'builder'}});
base.spawnCreep([WORK, CARRY, CARRY, MOVE], "Creep_3", {memory: {task: 'afk', role: 'carrier'}});
base.spawnCreep([WORK, CARRY, CARRY, MOVE], "Creep_2", {memory: {task: 'afk', role: 'carrier'}});
base.spawnCreep([WORK, WORK, CARRY, MOVE], "Creep_1", {memory: {task: 'afk', role: 'harvester'}});


// ════════════════════════════════════════════════════════════════════
// Core Creeps logic
// ════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────
// Harvester simple logic
var sHarvester = Game.creeps.Creep_1;

if (sHarvester !== undefined) {
    if (sHarvester.memory.task == 'afk') {
        sHarvester.memory.task = 'harvest';
    }
    else if (sHarvester.memory.task == 'harvest') {
        harvestFunctions.harvestEnergy(sHarvester, Energy_Main);
    }
    else if (sHarvester.memory.task == 'upload') {
        //harvestFunctions.uploadEnergy(sHarvester);
        sHarvester.drop(RESOURCE_ENERGY);
        sHarvester.memory.task = 'afk';
    }
}

// ─────────────────────────────────────────────
// Carrier1 simple logic
var sCarrier1 = Game.creeps.Creep_2;

if (sCarrier1 !== undefined) {
    if (sCarrier1.memory.task == 'afk' && (sCarrier1.store.getUsedCapacity() == 0)) {
        sCarrier1.memory.task = 'withdraw';
    }
    else if (sCarrier1.memory.task == 'afk' && (sCarrier1.store.getFreeCapacity() == 0)) {
        sCarrier1.memory.task = 'upgradeRC';
    }
    else if (sCarrier1.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sCarrier1);
    }
    else if (sCarrier1.memory.task == 'upgradeRC') {
        buildFunctions.upgradeRoomController(sCarrier1);
    }
}

// ─────────────────────────────────────────────
// Carrier2 simple logic
var sCarrier2 = Game.creeps.Creep_3;

if (sCarrier2 !== undefined) {
    if (sCarrier2.memory.task == 'afk' && (sCarrier2.store.getUsedCapacity() == 0)) {
        sCarrier2.memory.task = 'withdraw';
    }
    else if (sCarrier2.memory.task == 'afk' && (sCarrier2.store.getFreeCapacity() == 0)) {
        sCarrier2.memory.task = 'fillExtensions';
    }
    else if (sCarrier2.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sCarrier2);
    }
    else if (sCarrier2.memory.task == 'fillExtensions') {
        buildFunctions.fillExtensions(sCarrier2);
    }
}

// ─────────────────────────────────────────────
// Builder simple logic
var sBuilder = Game.creeps.Creep_4;

if (sBuilder !== undefined) {
    if ((sBuilder.memory.task == 'afk') && (sBuilder.store.getUsedCapacity() == 0)) {
        sBuilder.memory.task = 'withdraw';
    }
    else if (sBuilder.memory.task == 'afk') {

        if (sBuilder.pos.findClosestByRange(FIND_CONSTRUCTION_SITES) !== null) {
            sBuilder.memory.task = 'build';
        }
        else {
            sBuilder.memory.task = 'repair'
            console.log("test")
        }
    }
    else if (sBuilder.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sBuilder);
    }
    else if (sBuilder.memory.task == 'pickup') {
        buildFunctions.pickupEnergy(sBuilder);
    }
    else if (sBuilder.memory.task == 'build') {
        buildFunctions.buildStructure(sBuilder, BuildTask);
    }
    else if (sBuilder.memory.task == 'repair') {
        buildFunctions.repairStructure(sBuilder);
    }
}
