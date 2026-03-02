import { FLOORS } from '../config/constants';

export const generateZone = (floor, zonePrefix, count, startId = 1, type = 'Standard') => {
    return Array.from({ length: count }, (_, i) => ({
        id: `${floor}-${zonePrefix}${startId + i}`,
        status: ((i + startId) % 5 === 0) ? 'occupied' : ((i + startId) % 17 === 0) ? 'reserved' : ((i + startId) % 23 === 0) ? 'maintenance' : 'empty',
        type: type,
        isPremium: (i % 7 === 0),
        isDisabled: (i % 13 === 0)
    }));
};

export const generateFloorData = (floorsList = FLOORS) => {
    const data = {};
    floorsList.forEach(f => {
        data[f.id] = {
            evZone: generateZone(f.short, 'EV', 20, 1, 'EV'),
            evBikeZone: generateZone(f.short, 'EV-B', 20, 1, 'EV'), // Left
            evBikeZoneRight: generateZone(f.short, 'EV-BR', 20, 1, 'EV'), // Right
            zoneA: generateZone(f.short, 'A', 50, 1),
            zoneB: generateZone(f.short, 'B', 50, 1),
            zoneC: generateZone(f.short, 'C', 50, 1),
            zoneD: generateZone(f.short, 'D', 50, 1),
            zoneE: generateZone(f.short, 'E', 50, 1),
            zoneF: generateZone(f.short, 'F', 50, 1), // Block F
            vipZone: generateZone(f.short, 'VIP', 6, 1, 'Standard'),
            // New Main Bike Section (60 Slots per block)
            bikeBlockA: generateZone(f.short, 'BK-A', 60, 1, 'Bike'),
            bikeBlockB: generateZone(f.short, 'BK-B', 60, 1, 'Bike'),
            bikeBlockC: generateZone(f.short, 'BK-C', 60, 1, 'Bike'),
            bikeBlockD: generateZone(f.short, 'BK-D', 60, 1, 'Bike'),
        };
    });
    return data;
};

export const getAvailableSlotsCount = (floorData) => {
    let carEmpty = 0;
    let bikeEmpty = 0;
    let evEmpty = 0;

    Object.values(floorData).forEach(floorZones => {
        Object.values(floorZones).forEach(zoneArray => {
            zoneArray.forEach(slot => {
                if (slot.status === 'empty') {
                    if (slot.type === 'Bike') {
                        bikeEmpty++;
                    } else if (slot.type === 'EV') {
                        evEmpty++;
                    } else {
                        // Standard / Car
                        carEmpty++;
                    }
                }
            });
        });
    });

    return { carEmpty, bikeEmpty, evEmpty };
};
