function pickupEnergy(creep) {
    
    var target = Game.flags.Energy_Main.pos.findClosestByRange(FIND_DROPPED_RESOURCES);
    
    if(creep.pickup(target) == ERR_NOT_IN_RANGE) {
        creep.moveTo(target.pos);
    }
    
    if (creep.store.getFreeCapacity() == 0) {
        if (creep.memory.role == 'carrier') {
            creep.memory.task = 'afk';
        }
        else if (creep.memory.role == 'builder') {
            creep.memory.task = 'afk';
        }
    }
}  


function withdrawEnergy(creep) {
    
    var targets = Game.flags.Energy_Main.pos.findInRange(FIND_STRUCTURES, 1, 
    {filter: object => (object.structureType == STRUCTURE_CONTAINER) &&
                            (object.store.getUsedCapacity() !== 0)});
    
    if(targets.length != 0) {
        targets.sort((a, b) => b.store.getUsedCapacity(RESOURCE_ENERGY) - a.store.getUsedCapacity(RESOURCE_ENERGY));
        if(creep.withdraw(targets[0], RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            creep.moveTo(targets[0].pos);
        }
    }
    
    else {
        var target = Game.flags.Energy_Main.pos.findClosestByRange(FIND_DROPPED_RESOURCES);
        if(creep.pickup(target) == ERR_NOT_IN_RANGE) {
            creep.moveTo(target.pos);
        }
    }
    
    if (creep.store.getFreeCapacity() == 0) {
        if (creep.memory.role == 'carrier') {
            creep.memory.task = 'afk';
        }
        else if (creep.memory.role == 'builder') {
            creep.memory.task = 'afk';
        }
        else if (creep.memory.role == 'updater') {
            creep.memory.task = 'afk';
        }
    }
}  


function upgradeRoomController(creep) {
    
    var target = creep.room.controller;

    if(creep.upgradeController(target) == ERR_NOT_IN_RANGE) {
        creep.moveTo(target);
    }
    
    if (creep.store.getUsedCapacity() == 0) {
        creep.memory.task = 'afk';
    }
}  

function fillExtensions(creep) {
    
    var container = creep.pos.findClosestByRange(FIND_STRUCTURES,
        {filter: object => (object.structureType == STRUCTURE_EXTENSION) && (object.store.getFreeCapacity(RESOURCE_ENERGY) != 0)});
    
    if(container) {
        
        if(creep.transfer(container, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            creep.moveTo(container.pos);
        }
    }
    
    else if(Game.spawns.Amon.store.getUsedCapacity(RESOURCE_ENERGY) < 300) {

        var target = Game.spawns.Amon;
        if(creep.transfer(target, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            creep.moveTo(target.pos);
        }
    }
    
    if (creep.store.getUsedCapacity() == 0) {
        creep.memory.task = 'afk';
    }
}

function buildStructure(creep, BuildFlag) {
    if (BuildFlag !== undefined) {
        if (BuildFlag.pos.lookFor(LOOK_CONSTRUCTION_SITES).length != 0) {
            var target = BuildFlag.pos.lookFor(LOOK_CONSTRUCTION_SITES)[0];
        }
    }
    
    else {
        var target = creep.pos.findClosestByRange(FIND_CONSTRUCTION_SITES);
    }
    
    if(target) {
        if(creep.build(target) == ERR_NOT_IN_RANGE) {
            creep.moveTo(target.pos);
        }
    }
    else {
        creep.memory.task = 'repair';
    }

    if (creep.store.getUsedCapacity() == 0) {
        creep.memory.task = 'afk';
    }
} 

function repairStructure(creep) {
    
    var targets = creep.room.find(FIND_STRUCTURES, 
    {filter: object => object.hits < object.hitsMax});
    
    targets.sort((a,b) => a.hits - b.hits);

    if (targets.length > 0) {
        if (creep.repair(targets[0]) == ERR_NOT_IN_RANGE) {
            creep.moveTo(targets[0]);
        }
    }
    
    else {
        creep.memory.task = 'build';
    }

    if (creep.store.getUsedCapacity() == 0) {
        creep.memory.task = 'afk';
    }
} 


module.exports = {
    pickupEnergy,
    upgradeRoomController,
    buildStructure,
    repairStructure,
    fillExtensions,
    withdrawEnergy
};