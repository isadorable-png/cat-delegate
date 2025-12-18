/**
 * PIXEL ART RENDERER
 * Renders characters and cats for the Delegate Evaluation System
 */

const PixelArt = {
    // Color palette
    colors: {
        transparent: 'rgba(0,0,0,0)',
        black: '#1a1a1a',
        darkGray: '#3a3a3a',
        gray: '#6a6a6a',
        lightGray: '#a0a0a0',
        white: '#e8e8e8',
        offWhite: '#d4d4d4'
    },

    // Scale for rendering
    pixelSize: 4,

    /**
     * Draw pixel art from a 2D array
     * @param {CanvasRenderingContext2D} ctx - Canvas context
     * @param {Array} data - 2D array of color codes
     * @param {number} scale - Pixel scale
     * @param {number} offsetX - X offset
     * @param {number} offsetY - Y offset
     */
    drawPixelData(ctx, data, scale = 4, offsetX = 0, offsetY = 0) {
        const colorMap = {
            '.': this.colors.transparent,
            'X': this.colors.black,
            'D': this.colors.darkGray,
            'G': this.colors.gray,
            'L': this.colors.lightGray,
            'W': this.colors.white,
            'O': this.colors.offWhite
        };

        for (let y = 0; y < data.length; y++) {
            const row = data[y];
            for (let x = 0; x < row.length; x++) {
                const color = colorMap[row[x]] || this.colors.transparent;
                if (color !== this.colors.transparent) {
                    ctx.fillStyle = color;
                    ctx.fillRect(
                        offsetX + x * scale,
                        offsetY + y * scale,
                        scale,
                        scale
                    );
                }
            }
        }
    },

    /**
     * Character pixel art data (delegate figure)
     * Similar to reference image - tall figure in suit
     */
    characterData: [
        // Head
        '........XXXXXX........',
        '.......XWWWWWWX.......',
        '......XWWWWWWWWX......',
        '......XWWWWWWWWX......',
        '......XWXWWWXWWX......',
        '......XWWWWWWWWX......',
        '......XWWWGGWWWX......',
        '.......XWWWWWWX.......',
        '........XWWWWX........',
        // Neck
        '.........XWWX.........',
        '.........XWWX.........',
        // Shoulders and torso
        '....XXXXXXWWXXXXXX....',
        '...XDDDDDXWWXDDDDDX...',
        '..XDDDDDDDWWDDDDDDDX..',
        '..XDDDDDDDWWDDDDDDDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '.XDLDLDLDLDLDLDLDLDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '.XDLDLDLDLDLDLDLDLDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '.XDLDLDLDLDLDLDLDLDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '.XDDDDDDDDDDDDDDDDDX..',
        '..XDDDDDDDDDDDDDDDX...',
        '..XDDDDDDDDDDDDDDDX...',
        '...XDDDDDDDDDDDDDX....',
        '...XDDDDDDDDDDDDDX....',
        '....XDDDDDDDDDDDX.....',
        // Belt
        '....XXXXXXXXXXXXX.....',
        // Pants
        '....XWWWWWXWWWWWX.....',
        '....XWWWWWXWWWWWX.....',
        '....XWWWWWXWWWWWX.....',
        '....XWWWWWXWWWWWX.....',
        '....XWWWWWXWWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        '....XWWWWW.WWWWWX.....',
        // Feet
        '...XXXXXXX.XXXXXXX....',
        '...XXXXXXX.XXXXXXX....'
    ],

    /**
     * Cat pixel art data for each archetype
     * Face-forward style with ears, eyes, whiskers, and paws
     */
    catData: {
        strategist: [
            // Analytical cat with glasses - smart, calculating
            '................................',
            '....XX..................XX......',
            '...XWWX................XWWX.....',
            '..XWWWWX..............XWWWWX....',
            '..XWWWWWX............XWWWWWX....',
            '.XWWWWWWWXXXXXXXXXXWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWXXXXXXXXXXXXXXXXXXXWWWX....',
            '.XWWXDDDDDXWWWWXDDDDDXWWWWX....',
            '.XWWXDXWXDXWWWWXDXWXDXWWWWX....',
            '.XWWXDDDDDXXXXXXDDDDDXWWWWX....',
            '.XWWXXXXXXXXXXXXXXXXXXXWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '..XWWWWWWWWWWWWWWWWWWWWWWX.....',
            'X..XWWWWWWWWDDWWWWWWWWWWX..X...',
            '.X..XWWWWWWWWWWWWWWWWWX..X.....',
            '..X..XWWWWWWWWWWWWWWWX..X......',
            '.....XWWWWWWWWWWWWWWWX.........',
            '......XWWWWWWWWWWWWWX..........',
            '......XWWWWWWWWWWWWWX..........',
            '.....XWWWWWWWWWWWWWWWX.........',
            '....XWWWWWWWWWWWWWWWWWX........',
            '....XWWWWWWWWWWWWWWWWWX........',
            '....XWWX..........XWWX.........',
            '...XWWWX..........XWWWX........',
            '...XXXX............XXXX........',
            '................................',
            '................................',
            '................................',
            '................................'
        ],

        activist: [
            // Alert, energetic cat - wide eyes, ready for action
            '................................',
            '....XX..................XX......',
            '...XWWX................XWWX.....',
            '..XWWWWX..............XWWWWX....',
            '..XWWWWWX............XWWWWWX....',
            '.XWWWWWWWXXXXXXXXXXWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWXXXXXWWWWWWXXXXXWWWWWX.....',
            '.XWWXWWWWWXWWWWXWWWWWXWWWWX.....',
            '.XWWXWWXWWXWWWWXWWXWWXWWWWX.....',
            '.XWWXWWWWWXWWWWXWWWWWXWWWWX.....',
            '.XWWWXXXXXWWWWWWXXXXXWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '..XWWWWWWWWWWWWWWWWWWWWWWX.....',
            'X..XWWWWWWWWDDWWWWWWWWWWX..X...',
            '.X..XWWWWWDWWWWDWWWWWWX..X.....',
            '..X..XWWWWWDDDDWWWWWX..X.......',
            '.....XWWWWWWWWWWWWWWWX.........',
            '......XWWWWWWWWWWWWWX..........',
            '......XWWWWWWWWWWWWWX..........',
            '.....XWWWWWWWWWWWWWWWX.........',
            '....XWWWWWWWWWWWWWWWWWX........',
            '....XWWWWWWWWWWWWWWWWWX........',
            '....XWWX..........XWWX.........',
            '...XWWWX..........XWWWX........',
            '...XXXX............XXXX........',
            '................................',
            '................................',
            '................................',
            '................................'
        ],

        lurker: [
            // Sleepy/half-closed eyes cat - watching silently
            '................................',
            '................................',
            '................................',
            '....XX..................XX......',
            '...XWWX................XWWX.....',
            '..XWWWWX..............XWWWWX....',
            '..XWWWWWXXXXXXXXXXWWWWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '.XWWWXXXXXWWWWWWXXXXXWWWWX......',
            '.XWWWXDDDXWWWWWWXDDDXWWWWX......',
            '.XWWWXXXXXWWWWWWXXXXXWWWWX......',
            '.XWWWWWWWWWWWWWWWWWWWWWWWX......',
            '..XWWWWWWWWWWWWWWWWWWWWWX.......',
            'X..XWWWWWWWWDDWWWWWWWWWX..X.....',
            '.X..XWWWWWWWWWWWWWWWWX..X.......',
            '..X..XWWWWWWWWWWWWWX..X.........',
            '.....XWWWWWWWWWWWWWWX...........',
            '......XWWWWWWWWWWWWX............',
            '.....XWWWWWWWWWWWWWWX...........',
            '....XWWWWWWWWWWWWWWWWX..........',
            '....XWWWWWWWWWWWWWWWWX..........',
            '...XWWWWWWWWWWWWWWWWWWX.........',
            '...XXXXXXXXXXXXXXXXXXXXX........',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................'
        ],

        institutional: [
            // Formal cat with bow tie - conservative, proper
            '................................',
            '....XX..................XX......',
            '...XWWX................XWWX.....',
            '..XWWWWX..............XWWWWX....',
            '..XWWWWWX............XWWWWWX....',
            '.XWWWWWWWXXXXXXXXXXWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWWX....',
            '.XWWWXXXXXWWWWWWXXXXXWWWWWX.....',
            '.XWWXDDDDDXWWWWXDDDDDXWWWWX.....',
            '.XWWXDWXWDXWWWWXDWXWDXWWWWX.....',
            '.XWWXDDDDDXWWWWXDDDDDXWWWWX.....',
            '.XWWWXXXXXWWWWWWXXXXXWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '..XWWWWWWWWWWWWWWWWWWWWWWX......',
            'X..XWWWWWWWWDDWWWWWWWWWWX..X....',
            '.X..XWWWWWWWWWWWWWWWWWX..X......',
            '..X..XWWWWWWWWWWWWWWX..X........',
            '.....XWWWWWWWWWWWWWWX...........',
            '.....XWWWWWXDDXWWWWWX...........',
            '....XWWWWXDWWWDXWWWWWX..........',
            '....XWWWWXDWWWDXWWWWWX..........',
            '....XWWWWWXDDXWWWWWWWX..........',
            '....XWWWWWWWWWWWWWWWWX..........',
            '....XWWX..........XWWX.........',
            '...XWWWX..........XWWWX........',
            '...XXXX............XXXX........',
            '................................',
            '................................',
            '................................',
            '................................'
        ],

        experimentalist: [
            // Wild/messy fur cat - curious, chaotic energy
            '................................',
            '...XXX................XXX.......',
            '..XWWWX..............XWWWX......',
            '.XWWWWWX............XWWWWWX.....',
            '.XWLWLWWX..........XWWLWLWX.....',
            'XWWWWWWWWXXXXXXXXWWWWWWWWWWX....',
            'XWLWWWWWWWWWWWWWWWWWWWWWWLWX....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '.XWWWWWWWWWWWWWWWWWWWWWWWWX.....',
            '.XWWWXXXXXWWWWWWXXXXXWWWWX......',
            '.XWWXWWWWWXWWWWXWWWWWXWWWX......',
            '.XWWXWXWWWXWWWWXWWWXWXWWWX......',
            '.XWWXWWWWWXWWWWXWWWWWXWWWX......',
            '.XWWWXXXXXWWWWWWXXXXXWWWWX......',
            '.XWWWWWWWWWWWWWWWWWWWWWWWX......',
            '..XWWWWWWWWWWWWWWWWWWWWWX.......',
            'X..XWWWWWWWWDDWWWWWWWWWX..X.....',
            '.X..XWWWWWDWWWWDWWWWWX..X.......',
            '..X..XWWWWWDDDDWWWWX..X.........',
            '.....XWWWWWWWWWWWWWWX...........',
            '......XWWWWWWWWWWWWX............',
            '......XWWWWWWWWWWWWX............',
            '.....XWWWWWWWWWWWWWWX...........',
            '....XWWWWWWWWWWWWWWWWX..........',
            '....XWWWWWWWWWWWWWWWWX..........',
            '....XWWX..........XWWX.........',
            '...XWWWX..........XWWWX........',
            '...XXXX............XXXX........',
            '................................',
            '................................',
            '................................',
            '................................'
        ]
    },

    /**
     * Draw the main character
     */
    drawCharacter(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const scale = 3;
        const artWidth = this.characterData[0].length * scale;
        const artHeight = this.characterData.length * scale;
        const offsetX = (canvas.width - artWidth) / 2;
        const offsetY = (canvas.height - artHeight) / 2;
        
        this.drawPixelData(ctx, this.characterData, scale, offsetX, offsetY);
    },

    /**
     * Draw a cat for the given archetype
     */
    drawCat(canvasId, archetype) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const catArt = this.catData[archetype];
        if (!catArt) return;
        
        const scale = 4;
        const artWidth = catArt[0].length * scale;
        const artHeight = catArt.length * scale;
        const offsetX = (canvas.width - artWidth) / 2;
        const offsetY = (canvas.height - artHeight) / 2;
        
        this.drawPixelData(ctx, catArt, scale, offsetX, offsetY);
    },

    /**
     * Export cat canvas as PNG
     */
    exportCatPNG(canvasId, archetype) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        // Create a new canvas for export with transparent background
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = 256;
        exportCanvas.height = 256;
        const ctx = exportCanvas.getContext('2d');
        
        // Draw cat at larger scale
        const catArt = this.catData[archetype];
        if (!catArt) return;
        
        const scale = 8;
        const artWidth = catArt[0].length * scale;
        const artHeight = catArt.length * scale;
        const offsetX = (exportCanvas.width - artWidth) / 2;
        const offsetY = (exportCanvas.height - artHeight) / 2;
        
        this.drawPixelData(ctx, catArt, scale, offsetX, offsetY);
        
        // Create download link
        const link = document.createElement('a');
        link.download = `delegate-${archetype}-cat.png`;
        link.href = exportCanvas.toDataURL('image/png');
        link.click();
    },

    /**
     * Draw analog clock (aesthetic element)
     */
    drawClock(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = 35;
        
        // Clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw clock face (dashed circle)
        ctx.strokeStyle = this.colors.white;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        
        // Draw hour markers
        for (let i = 0; i < 12; i++) {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const x1 = centerX + (radius - 5) * Math.cos(angle);
            const y1 = centerY + (radius - 5) * Math.sin(angle);
            const x2 = centerX + (radius - 8) * Math.cos(angle);
            const y2 = centerY + (radius - 8) * Math.sin(angle);
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        
        // Get current time
        const now = new Date();
        const hours = now.getHours() % 12;
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        
        // Draw hour hand
        const hourAngle = ((hours + minutes / 60) * 30 - 90) * (Math.PI / 180);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(
            centerX + 18 * Math.cos(hourAngle),
            centerY + 18 * Math.sin(hourAngle)
        );
        ctx.stroke();
        
        // Draw minute hand
        const minuteAngle = ((minutes + seconds / 60) * 6 - 90) * (Math.PI / 180);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(
            centerX + 25 * Math.cos(minuteAngle),
            centerY + 25 * Math.sin(minuteAngle)
        );
        ctx.stroke();
        
        // Center dot
        ctx.fillStyle = this.colors.white;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
        ctx.fill();
    }
};

// PixelArt module available for any canvas-based rendering if needed

