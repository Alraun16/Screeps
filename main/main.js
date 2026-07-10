const harvestFunctions = require('harvestFunctions');
const buildFunctions = require('buildFunctions');

const base = Object.values(Game.spawns)[0];


// ════════════════════════════════════════════════════════════════════
// Flags
// ════════════════════════════════════════════════════════════════════
const Energy_Main = Game.flags.Energy_Main;
const Energy_Extra = Game.flags.Energy_Extra;
const BuildTask = Game.flags.BuildTask;
const CarryTask = Game.flags.CarryTask;

const economicCreeps = {
    harvesters: {
        creeps: [],
        count: 2
    },

    carriers: {
        creeps: [],
        count: 2
    },

    builders: {
        creeps: [],
        count: 2
    },

    updaters: {
        creeps: [],
        count: 1
    }
};



/*
MOVE 50
WORK 100
CARRY 50
*/

// ════════════════════════════════════════════════════════════════════
// Create base creeps
// ════════════════════════════════════════════════════════════════════
if(base.room.energyAvailable < 850) {
    console.log(1)
    // Base Updater - 200 - (WORK 100 | CARRY 50 | MOVE 50)
    base.spawnCreep([WORK, CARRY, MOVE], "Creep_7", {memory: {task: 'afk', role: 'updater', rank: 'basic'}});
    // Builder 2 - 200 - (WORK 100 | CARRY 50 | MOVE 50)
    base.spawnCreep([WORK, CARRY, MOVE], "Creep_6", {memory: {task: 'afk', role: 'builder'}});
    // Carrier 2 - 100 ___ (CARRY 50 | MOVE 50)
    base.spawnCreep([CARRY, MOVE], "Creep_5", {memory: {task: 'afk', role: 'carrier'}});
    // Harvester 2 - 150 ___ (WORK 100 | MOVE 50)
    base.spawnCreep([WORK, MOVE], "Creep_4", {memory: {task: 'afk', role: 'harvester'}});
    // Base Builder - 200 - (WORK 100 | CARRY 50 | MOVE 50)
    base.spawnCreep([WORK, CARRY, MOVE], "Creep_3", {memory: {task: 'afk', role: 'builder'}});
    // Base Carrier - 100 ___ (CARRY 50 | MOVE 50)
    base.spawnCreep([CARRY, MOVE], "Creep_2", {memory: {task: 'afk', role: 'carrier'}});
    // Base Harvester - 150 ___ (WORK 100 | MOVE 50)
    base.spawnCreep([WORK, MOVE], "Creep_1", {memory: {task: 'afk', role: 'harvester'}});
}

else {
    console.log(2)
    // Good Updater - 850 - (WORK 100 | WORK 100 | WORK 100 | WORK 100 | WORK 100 | CARRY 50 | CARRY 50 | CARRY 50 | MOVE 50 | MOVE 50)
    base.spawnCreep([WORK, WORK, WORK, WORK, WORK, CARRY, CARRY, CARRY, MOVE, MOVE], "Creep_7", {memory: {task: 'afk', role: 'updater', rank: 'standard'}});
    // Good Builder - 850 - (WORK 100 | WORK 100 | WORK 100 | WORK 100 | WORK 100 | CARRY 50 | CARRY 50 | CARRY 50 | MOVE 50 | MOVE 50 | MOVE 50 | MOVE 50)
    base.spawnCreep([WORK, WORK,  WORK,  WORK,  WORK, CARRY,  CARRY,  CARRY, MOVE, MOVE, MOVE, MOVE], "Creep_6", {memory: {task: 'afk', role: 'builder'}});
    // Good Carrier - 600 ___ (CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | MOVE 50 | MOVE 50)
    base.spawnCreep([CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE], "Creep_5", {memory: {task: 'afk', role: 'carrier'}});
    // Good Harvester - 550 ___ (WORK 100 | WORK 100 | WORK 100 | WORK 100 | WORK 100 | MOVE 50)
    base.spawnCreep([WORK, WORK, WORK, WORK, WORK, MOVE], "Creep_4", {memory: {task: 'afk', role: 'harvester'}});
    // Good Builder - 850 - (WORK 100 | WORK 100 | WORK 100 | WORK 100 | WORK 100 | CARRY 50 | CARRY 50 | CARRY 50 | MOVE 50 | MOVE 50 | MOVE 50 | MOVE 50)
    base.spawnCreep([WORK, WORK,  WORK,  WORK,  WORK, CARRY,  CARRY,  CARRY, MOVE, MOVE, MOVE, MOVE], "Creep_3", {memory: {task: 'afk', role: 'builder'}});
    // Good Carrier - 750 ___ (CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | CARRY 50 | MOVE 50 | MOVE 50 | MOVE 50 | MOVE 50 | MOVE 50)
    base.spawnCreep([CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, CARRY, MOVE, MOVE, MOVE, MOVE, MOVE], "Creep_2", {memory: {task: 'afk', role: 'carrier'}});
    // Good Harvester - 600 ___ (WORK 100 | WORK 100 | WORK 100 | WORK 100 | WORK 100 | CARRY 50 | MOVE 50)
    base.spawnCreep([WORK, WORK, WORK, WORK, WORK, CARRY, MOVE], "Creep_1", {memory: {task: 'afk', role: 'harvester'}});
}

console.log("Максимум энергии: ", base.room.energyCapacityAvailable);
console.log("Текущий уровень энергии: ", base.room.energyAvailable);
console.log("Количество крипов: ", Object.keys(Game.creeps).length);

// ════════════════════════════════════════════════════════════════════
// Harvesters
// ════════════════════════════════════════════════════════════════════
var sHarvester = Game.creeps.Creep_1;
if(sHarvester !== undefined) {
    if (sHarvester.memory.task == 'afk') {
        sHarvester.memory.task = 'harvest';
    }
    else if (sHarvester.memory.task == 'harvest') {
        harvestFunctions.harvestEnergy(sHarvester, Energy_Main);
    }
}

var sHarvester1 = Game.creeps.Creep_4;
if(sHarvester1 !== undefined) {
    /*if (sHarvester1.memory.task == 'afk') {
        sHarvester1.memory.task = 'harvest';
    }
    else if (sHarvester1.memory.task == 'harvest') {
        harvestFunctions.harvestEnergy(sHarvester1, Energy_Extra);
    }*/
    var source = Energy_Extra.pos.lookFor(LOOK_SOURCES)[0];
    if(sHarvester1.harvest(source) == ERR_NOT_IN_RANGE) {
        sHarvester1.moveTo(source);
    }
}


// ════════════════════════════════════════════════════════════════════
// Carriers
// ════════════════════════════════════════════════════════════════════
var sCarrier1 = Game.creeps.Creep_2;
if(sCarrier1 !== undefined) {
    if (sCarrier1.memory.task == 'afk' && (sCarrier1.store.getUsedCapacity() == 0)) {
        sCarrier1.memory.task = 'withdraw';
    }
    else if (sCarrier1.memory.task == 'afk' && (sCarrier1.store.getFreeCapacity() == 0)) {
        sCarrier1.memory.task = 'fillExtensions';
    }
    if (sCarrier1.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sCarrier1);
    }
    else if (sCarrier1.memory.task == 'fillExtensions') {
        buildFunctions.fillExtensions(sCarrier1);
    }
    /*
    else if (sCarrier1.memory.task == 'upgradeRC') {
        buildFunctions.upgradeRoomController(sCarrier1);
    }*/
}

var sCarrier2 = Game.creeps.Creep_5;
if(sCarrier2 !== undefined) {
    if (sCarrier2.memory.task == 'afk' && (sCarrier2.store.getUsedCapacity() == 0)) {
        sCarrier2.memory.task = 'withdraw';
    }
    else if (sCarrier2.memory.task == 'afk' && (sCarrier2.store.getFreeCapacity() == 0)) {
        sCarrier2.memory.task = 'fillExtensions';
    }
    if (sCarrier2.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sCarrier2);
    }
    else if (sCarrier2.memory.task == 'fillExtensions') {
        buildFunctions.fillExtensions(sCarrier2);
    }
    /*
    else if (sCarrier2.memory.task == 'upgradeRC') {
        buildFunctions.upgradeRoomController(sCarrier2);
    }*/
}


// ════════════════════════════════════════════════════════════════════
// Builder
// ════════════════════════════════════════════════════════════════════
var sBuilder1 = Game.creeps.Creep_3;
if(sBuilder1 !== undefined) {
    if ((sBuilder1.memory.task == 'afk') && (sBuilder1.store.getUsedCapacity() == 0)) {
        sBuilder1.memory.task = 'withdraw';
    }
    else if ((sBuilder1.memory.task == 'afk') && (sBuilder1.store.getFreeCapacity() == 0)) {
        sBuilder1.memory.task = 'build';
    }

    if (sBuilder1.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sBuilder1);
    }
    else if (sBuilder1.memory.task == 'build') {
        buildFunctions.buildStructure(sBuilder1, BuildTask);
    }
    else if (sBuilder1.memory.task == 'repair') {
        buildFunctions.repairStructure(sBuilder1);
    }
}

var sBuilder2 = Game.creeps.Creep_6;
if(sBuilder2 !== undefined) {
    if ((sBuilder2.memory.task == 'afk') && (sBuilder2.store.getUsedCapacity() == 0)) {
        sBuilder2.memory.task = 'withdraw';
    }
    else if ((sBuilder2.memory.task == 'afk') && (sBuilder2.store.getFreeCapacity() == 0)) {
        sBuilder2.memory.task = 'build';
    }

    if (sBuilder2.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sBuilder2);
    }
    else if (sBuilder2.memory.task == 'build') {
        buildFunctions.buildStructure(sBuilder2, BuildTask);
    }
    else if (sBuilder2.memory.task == 'repair') {
        buildFunctions.repairStructure(sBuilder2);
    }
}


// ════════════════════════════════════════════════════════════════════
// Updaters
// ════════════════════════════════════════════════════════════════════
var sUpdater = Game.creeps.Creep_7;
if(sUpdater !== undefined) {
    if ((sUpdater.memory.task == 'afk') && (sUpdater.store.getUsedCapacity() == 0)) {
        sUpdater.memory.task = 'withdraw';
    }
    else if ((sUpdater.memory.task == 'afk') && (sBuilder2.store.getFreeCapacity() == 0)) {
        sUpdater.memory.task = 'updateRC';
    }

    if (sUpdater.memory.task == 'withdraw') {
        buildFunctions.withdrawEnergy(sUpdater);
    }
    else if (sUpdater.memory.task == 'updateRC') {
        buildFunctions.upgradeRoomController(sUpdater);
    }
}

/*

// Carrier simple logic
if (Game.creeps.Creep_3.memory.task == 'afk') {
    Game.creeps.Creep_3.memory.task = 'harvest';
}
else if (Game.creeps.Creep_3.memory.task == 'harvest') {
    harvestFunctions.harvestEnergy(Game.creeps.Creep_1, Energy_Main);
}
else if (Game.creeps.Creep_3.memory.task == 'upload') {
    harvestFunctions.uploadEnergy(Game.creeps.Creep_1);
}

// Builder simple logic
if (Game.creeps.Creep_4.memory.task == 'afk') {
    Game.creeps.Creep_4.memory.task = 'harvest';
}
else if (Game.creeps.Creep_4.memory.task == 'harvest') {
    harvestFunctions.harvestEnergy(Game.creeps.Creep_1, Energy_Main);
}
else if (Game.creeps.Creep_4.memory.task == 'upload') {
    harvestFunctions.uploadEnergy(Game.creeps.Creep_1);
}
*/


/*
// Creeps Spawning
{   
    var harvesters = [];
    var carriers = [];
    
    if (Game.creeps.length !== undefined) {
         var i = Game.creeps.length;
    }
    else var i = 0;
    console.log(Game.creeps.length);
    if (harvesters.length < 3) {
        base.spawnCreep([WORK, WORK, CARRY, MOVE], "Creep_" + (i+1).toString(), {memory: {task: 'afk', role: 'harvester'}});
        harvesters.push(Game.creeps[i]);
    }
*/

/*
base.spawnCreep([WORK, CARRY, MOVE], "Creep_20", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_19", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_18", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_17", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_16", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_15", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_14", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_13", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_12", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_11", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_10", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_09", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_08", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_07", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_06", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_05", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_04", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_03", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, CARRY, MOVE], "Creep_02", {memory: {task: 'afk', role: 'undefine'}});
base.spawnCreep([WORK, WORK, CARRY, MOVE], "Creep_01", {memory: {task: 'afk', role: 'undefine'}});
*/


// Main creeps
/*
var H_2 = Game.creeps.Creep_02;
H_2.memory.role = 'harvester';
var H_3 = Game.creeps.Creep_03;
H_3.memory.role = 'harvester';

var C_1 = Game.creeps.Creep_04;
C_1.memory.role = 'carrier';
var C_2 = Game.creeps.Creep_05;
C_2.memory.role = 'carrier';
var C_3 = Game.creeps.Creep_06;
C_3.memory.role = 'carrier';

var W_1 = Game.creeps.Creep_07;
W_1.memory.role = 'worker';
var W_2 = Game.creeps.Creep_08;
W_2.memory.role = 'worker';
var W_3 = Game.creeps.Creep_09;
W_3.memory.role = 'worker';

var B_1 = Game.creeps.Creep_10;
B_1.memory.role = 'builder';
var B_2 = Game.creeps.Creep_11;
B_2.memory.role = 'builder';
var B_3 = Game.creeps.Creep_12;
B_3.memory.role = 'builder';
}

// Other creeps
{
var H_4 = Game.creeps.Creep_13;
H_4.memory.role = 'harvester';

var C_4 = Game.creeps.Creep_14;
C_4.memory.role = 'carrier';

var W_4 = Game.creeps.Creep_15;
W_4.memory.role = 'worker';

var B_4 = Game.creeps.Creep_16;
B_4.memory.role = 'builder';
var B_5 = Game.creeps.Creep_17;
B_5.memory.role = 'builder';
var B_6 = Game.creeps.Creep_18;
B_6.memory.role = 'builder';
var B_7 = Game.creeps.Creep_19;
B_7.memory.role = 'builder';
var B_8 = Game.creeps.Creep_20;
B_8.memory.role = 'builder';
}
*/



/*
if (harvesters.length > 0) {
    for (var i in harvesters) {
        var creep = harvesters[i];
        if (creep.memory.task == 'harvest') {
            harvestFunctions.harvestEnergy(creep, Energy_Main);
        }
        else if (creep.memory.task == 'upload') {
            harvestFunctions.uploadEnergy(creep);
        }
    }
}
*/

/*
for (var i in Game.creeps) {
    var creep = Game.creeps[i];
    
    if (creep.memory.task == 'afk' && creep.memory.role == 'carrier') {
        var target = Game.spawns.Artangmor;
        
        if (creep.transfer(target, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            creep.moveTo(target.pos);
        }
        
        creep.transfer(target, RESOURCE_ENERGY);
        
        if (creep.store.getUsedCapacity() == 0) {
            creep.memory.task = 'harvest';
        }
            
    }
    
    else if (creep.memory.task == 'afk') {
        
        if (creep.store.getUsedCapacity() == 0) {
                creep.memory.task = 'harvest';
            }
        
        else if (creep.memory.role == 'worker') {
            if (creep.store.getUsedCapacity() == 50) {
                creep.memory.task = 'upgradeRoomController';
            }
        }
        
        else if (creep.memory.role == 'builder') {

            if (creep.pos.findClosestByRange(FIND_MY_CONSTRUCTION_SITES) != null) {
                creep.memory.task = 'build';
            }
            
            else if (creep.room.find(FIND_MY_STRUCTURES, {filter: object => object.hits < object.hitsMax}) != null) {
                creep.memory.task = 'repair';
            }
            
            else {
                creep.memory.task = 'upgradeRoomController';
            }
        }
    }
}  


for (var i in Game.creeps) {
    
    if (Game.creeps[i].memory.task == 'harvest' && creep.memory.role == 'carrier') {
        harvestFunctions.fastHarvestEnergy(Game.creeps[i], Energy_Extra);
    }
    
    else if (Game.creeps[i].memory.task == 'harvest') {
        harvestFunctions.fastHarvestEnergy(Game.creeps[i], Energy_Main);
    }
    
    else if (Game.creeps[i].memory.task == 'build') {
        buildFunctions.buildStructure(Game.creeps[i], BuildTask);
    }
    
    else if (Game.creeps[i].memory.task == 'repair') {
        buildFunctions.repairStructure(Game.creeps[i]);
    }
    
    else if (Game.creeps[i].memory.task == 'upgradeRoomController') {
        buildFunctions.upgradeRoomController(Game.creeps[i]);
    }
}    
 
*/


/*
for(var i in Game.creeps) {
    Game.creeps[i].suicide();
}  
*/

