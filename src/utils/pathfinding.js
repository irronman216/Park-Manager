/**
 * A* Pathfinding Utility for Park Manager
 * Handles grid-based navigation and instruction generation.
 */

class Node {
    constructor(x, y, walkable = true) {
        this.x = x;
        this.y = y;
        this.walkable = walkable;
        this.g = 0; // Cost from start
        this.h = 0; // Heuristic cost to end
        this.f = 0; // Total cost (g + h)
        this.parent = null;
    }
}

export const findPath = (gridData, startPos, endPos) => {
    const rows = gridData.length;
    const cols = gridData[0].length;
    
    const openList = [];
    const closedList = new Set();
    
    const grid = gridData.map((row, y) => row.map((walkable, x) => new Node(x, y, walkable === 0)));
    
    const startNode = grid[startPos.y][startPos.x];
    const endNode = grid[endPos.y][endPos.x];
    
    openList.push(startNode);
    
    while (openList.length > 0) {
        // Get node with lowest F cost
        let currentIndex = 0;
        for (let i = 0; i < openList.length; i++) {
            if (openList[i].f < openList[currentIndex].f) {
                currentIndex = i;
            }
        }
        
        const currentNode = openList[currentIndex];
        
        // Check if reached destination
        if (currentNode.x === endNode.x && currentNode.y === endNode.y) {
            const path = [];
            let temp = currentNode;
            while (temp.parent) {
                path.push({ x: temp.x, y: temp.y });
                temp = temp.parent;
            }
            path.push({ x: startNode.x, y: startNode.y });
            return path.reverse();
        }
        
        // Move current node from open to closed
        openList.splice(currentIndex, 1);
        closedList.add(`${currentNode.x},${currentNode.y}`);
        
        // Check neighbors
        const neighbors = [
            { x: 0, y: -1 }, { x: 0, y: 1 },
            { x: -1, y: 0 }, { x: 1, y: 0 }
        ];
        
        for (const neighborOffset of neighbors) {
            const nx = currentNode.x + neighborOffset.x;
            const ny = currentNode.y + neighborOffset.y;
            
            if (nx >= 0 && nx < cols && ny >= 0 && ny < rows) {
                const neighborNode = grid[ny][nx];
                
                if (neighborNode.walkable && !closedList.has(`${nx},${ny}`)) {
                    const gScore = currentNode.g + 1;
                    let better = false;
                    
                    if (!openList.includes(neighborNode)) {
                        neighborNode.h = Math.abs(neighborNode.x - endNode.x) + Math.abs(neighborNode.y - endNode.y);
                        openList.push(neighborNode);
                        better = true;
                    } else if (gScore < neighborNode.g) {
                        better = true;
                    }
                    
                    if (better) {
                        neighborNode.parent = currentNode;
                        neighborNode.g = gScore;
                        neighborNode.f = neighborNode.g + neighborNode.h;
                    }
                }
            }
        }
    }
    
    return []; // No path found
};

export const getTurnByTurnInstructions = (path, landmarks) => {
    if (!path || path.length < 2) return ["Stay at Lobby"];
    
    const instructions = [];
    let currentDir = null; // 'N', 'S', 'E', 'W'
    
    for (let i = 0; i < path.length - 1; i++) {
        const p1 = path[i];
        const p2 = path[i + 1];
        
        let moveDir = "";
        if (p2.x > p1.x) moveDir = "E";
        else if (p2.x < p1.x) moveDir = "W";
        else if (p2.y > p1.y) moveDir = "S";
        else if (p2.y < p1.y) moveDir = "N";
        
        // Landmark check (closest pillar or zone)
        const landmark = landmarks.find(l => l.x === p1.x && l.y === p1.y);
        
        if (currentDir && moveDir !== currentDir) {
            const turn = (currentDir === "N" && moveDir === "E") || (currentDir === "E" && moveDir === "S") || (currentDir === "S" && moveDir === "W") || (currentDir === "W" && moveDir === "N") ? "Right" : "Left";
            instructions.push(`Turn ${turn}${landmark ? ` at ${landmark.name}` : ""}`);
        } else if (i === 0) {
            instructions.push(`Head ${moveDir === "N" ? "North" : moveDir === "S" ? "South" : moveDir === "E" ? "East" : "West"}${landmark ? ` from ${landmark.name}` : ""}`);
        } else if (landmark && i % 4 === 0) {
            instructions.push(`Keep straight past ${landmark.name}`);
        }
        
        currentDir = moveDir;
    }
    
    instructions.push("Arrive at Destination Slot");
    return instructions;
};
