function harvestEnergy(creep, energy_flag) {
    if (energy_flag !== undefined) {
        var source = energy_flag.pos.lookFor(LOOK_SOURCES)[0];
    }
    else {
        var source = creep.pos.findClosestByRange(FIND_SOURCES);
    }
    
    if(creep.pos.lookFor(LOOK_STRUCTURES).
        filter(object => (object.structureType === STRUCTURE_CONTAINER ) &&
              (object.store.getFreeCapacity() !== 0)).length !== 0) {
        creep.harvest(source);
    }

    else {

        var container = source.pos.findClosestByRange(FIND_STRUCTURES,
            {filter: object => (object.structureType === STRUCTURE_CONTAINER) /*|| (object.structureType === STRUCTURE_STORAGE)*/});
        
        if(container) {
            console.log("TEST")
            container = source.pos.findClosestByRange(FIND_STRUCTURES,
                {filter: object => ((object.structureType === STRUCTURE_CONTAINER) /*|| (object.structureType === STRUCTURE_STORAGE)*/) &&
                        (object.store.getFreeCapacity() !== 0) &&
                        (object.pos.lookFor(LOOK_CREEPS).length === 0)});
            if(container) {
                if(creep.pos !== container.pos) {
                    creep.moveTo(container.pos);
                }
            }
        }
        
        else {
            if(creep.harvest(source) == ERR_NOT_IN_RANGE) {
                creep.moveTo(source);
            }
        }
    }
    
}  


function uploadEnergy(creep) {
    var container = creep.pos.findClosestByRange(FIND_STRUCTURES, 
    {filter: object => (object.structureType == STRUCTURE_CONTAINER) && 
                                (object.store.getFreeCapacity(RESOURCE_ENERGY) != 0)});
    
    if(container) {
        if(creep.transfer(container, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
            creep.moveTo(container.pos);
        }
    }
    else {
        creep.drop(RESOURCE_ENERGY);
    }
    
    if (creep.store.getUsedCapacity() == 0) {
        creep.memory.task = 'afk';
    }
}


module.exports = {
    harvestEnergy,
    uploadEnergy
};