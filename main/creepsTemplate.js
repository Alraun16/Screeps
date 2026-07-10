function spawnHarvester (spawn) {
    
    if(spawn.room.energyAvailable < 850) {
        console.log("Basic Harvester spawning");

        // Base Harvester - 150 ___ (WORK 100 | MOVE 50)
        spawn.spawnCreep(
            [WORK, MOVE],
            `Harvester_${Game.time}`,
            {
                memory: {
                    task: 'afk',
                    role: 'harvester',
                    rank: 'basic'
                }
            }
        );
    }
    
    else {
        console.log("Standard Harvester spawning");

        // Standard Harvester - 600 ___ (WORK 100 | WORK 100 | WORK 100 | WORK 100 | WORK 100 | CARRY 50 | MOVE 50)
        spawn.spawnCreep(
            [WORK, WORK, WORK, WORK, WORK, CARRY, MOVE],
            `Harvester_${Game.time}`,
            {
                memory: {
                    task: 'afk',
                    role: 'harvester',
                    rank: 'standard'
                }
            }
        );
    }
}

function spawnCarrier (index) {

}

function spawnBuilder (index) {

}

function spawnUpdater (index) {

}

module.exports = {
    spawnHarvester,
    spawnCarrier,
    spawnBuilder,
    spawnUpdater
};