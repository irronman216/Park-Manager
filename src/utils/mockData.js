import { FLOORS } from '../config/constants';

export const generateZone = (floor, zonePrefix, count, startId = 1, type = 'Standard', seed = 0) => {
    const sizes = ['Small', 'Sedan', 'SUV'];
    const dims = {
        'Small': '4.5m x 2.2m',
        'Sedan': '5.0m x 2.4m',
        'SUV': '5.5m x 2.6m',
        'Bike': '2.2m x 1.0m'
    };
    
    return Array.from({ length: count }, (_, i) => {
        const offset = i + startId + seed;
        const sizeClass = type === 'Bike' ? 'Bike' : sizes[offset % 3];
        const distance = Math.floor(15 + (i * 2.5) + (seed % 20));
        
        return {
            id: `${floor}-${zonePrefix}${startId + i}`,
            status: (offset % 5 === 0) ? 'occupied' : (offset % 17 === 0) ? 'reserved' : (offset % 23 === 0) ? 'maintenance' : 'empty',
            type: type,
            sizeClass: sizeClass,
            dimensions: dims[sizeClass],
            distanceFromExit: distance,
            isNearExit: distance < 45,
            isPremium: ((offset + 2) % 7 === 0),
            isDisabled: ((offset + 5) % 13 === 0)
        };
    });
};

export const generateFloorData = (floorsList = FLOORS, facilityId = null, bookedSlots = []) => {
    // Generate a simple numeric seed from the facility string
    const seed = facilityId ? facilityId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) : 0;

    const data = {};
    floorsList.forEach((f, floorIndex) => {
        // Floor specific seed offset
        const floorSeed = seed + (floorIndex * 100);

        const floorZones = {
            evZone: generateZone(f.short, 'EV', 20, 1, 'EV', floorSeed),
            evBikeZone: generateZone(f.short, 'EV-B', 20, 1, 'EV', floorSeed + 10), // Left
            evBikeZoneRight: generateZone(f.short, 'EV-BR', 20, 1, 'EV', floorSeed + 20), // Right
            zoneA: generateZone(f.short, 'A', 50, 1, 'Standard', floorSeed + 30),
            zoneB: generateZone(f.short, 'B', 50, 1, 'Standard', floorSeed + 40),
            zoneC: generateZone(f.short, 'C', 50, 1, 'Standard', floorSeed + 50),
            zoneD: generateZone(f.short, 'D', 50, 1, 'Standard', floorSeed + 60),
            zoneE: generateZone(f.short, 'E', 50, 1, 'Standard', floorSeed + 70),
            zoneF: generateZone(f.short, 'F', 50, 1, 'Standard', floorSeed + 80), // Block F
            vipZone: generateZone(f.short, 'VIP', 6, 1, 'Standard', floorSeed + 90),
            // New Main Bike Section (60 Slots per block)
            bikeBlockA: generateZone(f.short, 'BK-A', 60, 1, 'Bike', floorSeed + 100),
            bikeBlockB: generateZone(f.short, 'BK-B', 60, 1, 'Bike', floorSeed + 110),
            bikeBlockC: generateZone(f.short, 'BK-C', 60, 1, 'Bike', floorSeed + 120),
            bikeBlockD: generateZone(f.short, 'BK-D', 60, 1, 'Bike', floorSeed + 130),
        };

        // Apply dynamically booked slots from this user session
        if (bookedSlots && bookedSlots.length > 0) {
            Object.values(floorZones).forEach(zoneArray => {
                zoneArray.forEach(slot => {
                    if (bookedSlots.includes(slot.id)) {
                        slot.status = 'occupied'; // Treat dynamically booked slots as occupied
                    }
                });
            });
        }

        data[f.id] = floorZones;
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

    const totalEmpty = carEmpty + bikeEmpty + evEmpty;
    return { carEmpty, bikeEmpty, evEmpty, totalEmpty };
};
